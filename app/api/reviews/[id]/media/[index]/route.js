import {
  runtime,
  identity,
  findReview,
  canRead,
  fail,
  problem,
} from '../../../../../../lib/server/review-runtime';
export const dynamic = 'force-dynamic';
export async function GET(request, { params }) {
  try {
    const { id, index } = await params,
      r = runtime(),
      row = await findReview(r.db, id);
    if (!canRead(await identity(request), row, r.ownerEmail))
      throw problem('Media not found.', 404);
    const n = Number(index),
      items = JSON.parse(row.media || '[]');
    if (!Number.isInteger(n) || n < 0 || !items[n]) throw problem('Media not found.', 404);
    const object = await r.bucket.get(items[n].key);
    if (!object) throw problem('Media not found.', 404);
    return new Response(object.body, {
      headers: {
        'Content-Type': items[n].type,
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'none'",
      },
    });
  } catch (e) {
    return fail(e);
  }
}
