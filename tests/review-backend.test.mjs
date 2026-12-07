import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// Test the server adapter's HTTP contract without network requests or real secrets.
// Next.js supplies the server-only marker; Node's test runner does not.
const source = (
  await readFile(new URL('../lib/server/vercel-backend.js', import.meta.url), 'utf8')
).replace("import 'server-only';", '');
const { database, getUser, backend } = await import(
  'data:text/javascript;base64,' + Buffer.from(source).toString('base64')
);

async function withBackend(mockFetch, run) {
  const saved = {
    fetch: globalThis.fetch,
    url: process.env.SUPABASE_URL,
    key: process.env.SUPABASE_SERVICE_ROLE_KEY,
  };
  process.env.SUPABASE_URL = 'https://review-backend.example';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-server-key';
  globalThis.fetch = mockFetch;
  try {
    await run();
  } finally {
    globalThis.fetch = saved.fetch;
    for (const [name, value] of [
      ['SUPABASE_URL', saved.url],
      ['SUPABASE_SERVICE_ROLE_KEY', saved.key],
    ]) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
}

test('review adapter retains public visibility and per-product filtering', async () => {
  await withBackend(
    async (url, options) => {
      const params = new URL(url).searchParams;
      assert.equal(params.get('product_slug'), 'eq.abstergo-1');
      assert.equal(params.get('deleted_at'), 'is.null');
      assert.match(params.get('or'), /status.eq.published/);
      assert.equal(options.headers.Authorization, 'Bearer test-server-key');
      return Response.json([{ id: 'review-1', rating: 5 }]);
    },
    async () => {
      const result = await database
        .prepare('SELECT * FROM product_reviews WHERE product_slug = ?')
        .bind('abstergo-1', '', false)
        .all();
      assert.equal(result.results[0].id, 'review-1');
    },
  );
});
test('new reviews persist pending with the correct author and product', async () => {
  await withBackend(
    async (url, options) => {
      assert.equal(options.method, 'POST');
      const row = JSON.parse(options.body);
      assert.equal(row.product_slug, 'voltis-power-ultra');
      assert.equal(row.author_id, 'author-1');
      assert.equal(row.status, 'pending');
      assert.equal(row.purchase_verified, 0);
      return new Response(null, { status: 201 });
    },
    async () => {
      await database
        .prepare('INSERT INTO product_reviews')
        .bind(
          'review-1',
          'voltis-power-ultra',
          'author-1',
          'Customer',
          'Designer',
          5,
          'A useful and detailed customer review.',
          'pending',
          0,
          '[]',
          1,
          '2026-12-07',
          '2026-12-07',
        )
        .run();
    },
  );
});
test('moderation uses optimistic version checking', async () => {
  await withBackend(
    async (url, options) => {
      const params = new URL(url).searchParams;
      assert.equal(params.get('id'), 'eq.review-1');
      assert.equal(params.get('version'), 'eq.1');
      const update = JSON.parse(options.body);
      assert.equal(update.status, 'published');
      assert.equal(update.version, 2);
      assert.equal(update.purchase_verified, 1);
      return Response.json([{ id: 'review-1' }]);
    },
    async () => {
      const result = await database
        .prepare("UPDATE product_reviews SET status = 'published'")
        .bind(1, '2026-12-07', 'review-1', 1)
        .run();
      assert.equal(result.meta.changes, 1);
    },
  );
});
test('identity is verified by the backend rather than trusting cookie contents', async () => {
  await withBackend(
    async (url, options) => {
      assert.equal(new URL(url).pathname, '/auth/v1/user');
      assert.equal(options.headers.Authorization, 'Bearer test-session');
      return Response.json({ id: 'author-1', email: 'customer@example.com' });
    },
    async () => {
      const request = new Request('https://store.example', {
        headers: { Cookie: 'abstergo_session=test-session' },
      });
      assert.deepEqual(await getUser(request), { id: 'author-1', email: 'customer@example.com' });
      assert.equal(await getUser(new Request('https://store.example')), null);
    },
  );
});
