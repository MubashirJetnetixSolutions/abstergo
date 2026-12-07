import { permissions, canRead, checkOrigin, validateReview } from './review-policy';
import { findReviewProduct } from '../reviews/catalog';
import { database, storage, getUser } from './vercel-backend';
export { permissions, canRead, checkOrigin, validateReview };
export const json = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: { 'Cache-Control': 'private, no-store', Vary: 'Cookie' },
  });
export const fail = (e) =>
  json(
    {
      error: e.status
        ? e.message
        : 'The review service is temporarily unavailable. Please try again.',
    },
    e.status || 503,
  );
export const problem = (message, status) => Object.assign(new Error(message), { status });
export const reviewsConfigured = () =>
  !!process.env.SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !process.env.SUPABASE_URL.includes('YOUR-PROJECT');

export const identity = getUser;
export function runtime() {
  if (!reviewsConfigured())
    throw problem('Connect the review backend to enable live reviews.', 503);
  return { db: database, bucket: storage, ownerEmail: process.env.REVIEW_OWNER_EMAIL || '' };
}
export async function requireUser(request) {
  const user = await identity(request);
  if (!user) throw problem('Sign in to write or edit a review.', 401);
  return user;
}
export function publicReview(row, user, ownerEmail) {
  let media = [];
  try {
    media = JSON.parse(row.media);
  } catch {}
  return {
    id: row.id,
    productSlug: row.product_slug,
    name: row.name,
    role: row.role,
    rating: row.rating,
    text: row.body,
    status: row.status,
    purchaseVerified: !!row.purchase_verified,
    version: row.version,
    updatedAt: row.updated_at,
    ...permissions(user, row, ownerEmail),
    media: media.map((m, i) => ({
      type: m.type.startsWith('video/') ? 'video' : 'image',
      src: '/api/reviews/' + row.id + '/media/' + i,
      alt: m.name,
    })),
  };
}
export async function findReview(db, id) {
  const row = await db
    .prepare('SELECT * FROM product_reviews WHERE id = ? AND deleted_at IS NULL')
    .bind(id)
    .first();
  if (!row) throw problem('Review not found.', 404);
  return row;
}
export async function readForm(request) {
  const length = Number(request.headers.get('content-length') || 0);
  if (length > 4 * 1024 * 1024)
    throw problem('Your upload is too large. Use 3 MB total or less.', 413);
  const reader = request.body?.getReader();
  if (!reader) throw problem('A review is required.', 400);
  let total = 0;
  const chunks = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > 4 * 1024 * 1024) {
      await reader.cancel();
      throw problem('Your upload is too large. Use 3 MB total or less.', 413);
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  const form = await new Response(bytes, {
    headers: { 'Content-Type': request.headers.get('content-type') || '' },
  }).formData();
  return { form, fields: validateReview(Object.fromEntries(form)) };
}
export async function saveMedia(form, bucket, reviewId) {
  const files = form.getAll('media').filter((f) => typeof f !== 'string' && f.size > 0);
  if (files.length > 4 || files.reduce((n, f) => n + f.size, 0) > 3 * 1024 * 1024)
    throw problem('Choose up to 4 files, with a combined size of 3 MB or less.', 400);
  const result = [];
  try {
    for (const file of files) {
      const bytes = await file.arrayBuffer(),
        a = new Uint8Array(bytes),
        t = file.type;
      const good =
        (t === 'image/jpeg' && a[0] === 255 && a[1] === 216 && a[2] === 255) ||
        (t === 'image/png' && a[0] === 137 && a[1] === 80 && a[2] === 78 && a[3] === 71) ||
        (t === 'image/webp' &&
          String.fromCharCode(...a.slice(0, 4)) === 'RIFF' &&
          String.fromCharCode(...a.slice(8, 12)) === 'WEBP') ||
        (t === 'video/mp4' && String.fromCharCode(...a.slice(4, 8)) === 'ftyp') ||
        (t === 'video/webm' && a[0] === 26 && a[1] === 69 && a[2] === 223 && a[3] === 163);
      if (!good) throw problem('Unsupported media. Use JPG, PNG, WebP, MP4 or WebM.', 400);
      const key = 'reviews/' + reviewId + '/' + crypto.randomUUID();
      await bucket.put(key, bytes, { httpMetadata: { contentType: t } });
      result.push({ key, type: t, name: file.name.slice(0, 150) });
    }
    return result;
  } catch (e) {
    await Promise.all(result.map((m) => bucket.delete(m.key)));
    throw e;
  }
}
export function validateProduct(slug) {
  if (!findReviewProduct(slug)) throw problem('Product not found.', 400);
}
