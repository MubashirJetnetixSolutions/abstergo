// Server-only adapter. Never import this module from a client component.
import 'server-only';
const config = () => {
  const url = process.env.SUPABASE_URL,
    key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw Object.assign(new Error('Reviews need backend setup.'), { status: 503 });
  return { url: url.replace(/\/$/, ''), key };
};
export async function backend(path, options = {}) {
  const { url, key } = config();
  const res = await fetch(url + path, {
    ...options,
    cache: 'no-store',
    headers: { apikey: key, Authorization: 'Bearer ' + key, ...options.headers },
  });
  if (!res.ok) {
    if (res.status === 409)
      throw Object.assign(
        new Error('You already have a review for this product. Refresh to edit it.'),
        { status: 409 },
      );
    console.error('Review backend request failed', res.status);
    throw Object.assign(new Error('The review service could not complete this request.'), {
      status: 503,
    });
  }
  return res;
}
export async function getUser(request) {
  const token = request.headers
    .get('cookie')
    ?.split(';')
    .map((s) => s.trim())
    .find((s) => s.startsWith('abstergo_session='))
    ?.slice(17);
  if (!token) return null;
  try {
    const { url, key } = config();
    const res = await fetch(url + '/auth/v1/user', {
      headers: { apikey: key, Authorization: 'Bearer ' + decodeURIComponent(token) },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const user = await res.json();
    return user.id && user.email ? { id: user.id, email: user.email } : null;
  } catch {
    return null;
  }
}
const eq = (v) => 'eq.' + String(v);
const query = (q) => new URLSearchParams(q).toString();
async function rows(q) {
  return (await backend('/rest/v1/product_reviews?' + query(q))).json();
}
async function update(q, data) {
  return (
    await backend('/rest/v1/product_reviews?' + query(q), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify(data),
    })
  ).json();
}
export const database = {
  prepare(sql) {
    return {
      bind(...v) {
        return {
          async first() {
            if (sql.includes('product_slug = ?'))
              return (
                (
                  await rows({
                    select: 'id',
                    product_slug: eq(v[0]),
                    author_id: eq(v[1]),
                    limit: 1,
                  })
                )[0] || null
              );
            return (
              (await rows({ select: '*', id: eq(v[0]), deleted_at: 'is.null', limit: 1 }))[0] ||
              null
            );
          },
          async all() {
            const [slug, author, owner] = v;
            const q = {
              select: '*',
              product_slug: eq(slug),
              deleted_at: 'is.null',
              order: 'created_at.desc',
              limit: 100,
            };
            if (!owner) q.or = '(status.eq.published,author_id.eq.' + author + ')';
            return { results: await rows(q) };
          },
          async run() {
            if (sql.startsWith('INSERT')) {
              const columns = [
                'id',
                'product_slug',
                'author_id',
                'name',
                'role',
                'rating',
                'body',
                'status',
                'purchase_verified',
                'media',
                'version',
                'created_at',
                'updated_at',
              ];
              await backend('/rest/v1/product_reviews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(Object.fromEntries(columns.map((k, i) => [k, v[i]]))),
              });
              return { meta: { changes: 1 } };
            }
            let id, version, data, author;
            if (sql.includes("SET status = 'published'")) {
              [, , id, version] = v;
              data = {
                status: 'published',
                purchase_verified: v[0],
                updated_at: v[1],
                version: version + 1,
              };
            } else if (sql.includes('SET name = ?')) {
              id = v[6];
              author = v[7];
              version = v[8];
              data = {
                name: v[0],
                role: v[1],
                rating: v[2],
                body: v[3],
                status: 'pending',
                media: v[4],
                updated_at: v[5],
                version: version + 1,
              };
            } else if (sql.includes('SET deleted_at = ?')) {
              id = v[2];
              version = v[3];
              data = { deleted_at: v[0], updated_at: v[1], version: version + 1 };
            } else throw new Error('Unsupported review operation');
            const q = { id: eq(id), version: eq(version), deleted_at: 'is.null' };
            if (author) q.author_id = eq(author);
            return { meta: { changes: (await update(q, data)).length } };
          },
        };
      },
    };
  },
};
const objectPath = (key) =>
  '/storage/v1/object/review-media/' + key.split('/').map(encodeURIComponent).join('/');
export const storage = {
  async put(key, bytes, options) {
    await backend(objectPath(key), {
      method: 'POST',
      headers: { 'Content-Type': options.httpMetadata.contentType },
      body: bytes,
    });
  },
  async delete(key) {
    await backend(objectPath(key), { method: 'DELETE' });
  },
  async get(key) {
    try {
      const response = await backend(objectPath(key));
      return { body: response.body };
    } catch {
      return null;
    }
  },
};
