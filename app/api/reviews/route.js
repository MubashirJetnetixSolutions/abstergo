import {
  runtime,
  reviewsConfigured,
  identity,
  requireUser,
  json,
  fail,
  problem,
  checkOrigin,
  readForm,
  saveMedia,
  publicReview,
  validateProduct,
} from '../../../lib/server/review-runtime';
export const dynamic = 'force-dynamic';
export async function GET(request) {
  try {
    const slug = new URL(request.url).searchParams.get('product');
    validateProduct(slug);
    if (!reviewsConfigured())
      return json({ demo: true, authenticated: false, isOwner: false, reviews: [] });
    const { db, ownerEmail } = runtime(),
      user = await identity(request);
    const isOwner = !!user && user.email.toLowerCase() === ownerEmail.toLowerCase();
    const result = await db
      .prepare(
        "SELECT * FROM product_reviews WHERE product_slug = ? AND deleted_at IS NULL AND (status = 'published' OR author_id = ? OR ? = 1) ORDER BY created_at DESC LIMIT 100",
      )
      .bind(slug, user?.id || '', isOwner ? 1 : 0)
      .all();
    return json({
      authenticated: !!user,
      isOwner,
      reviews: result.results.map((r) => publicReview(r, user, ownerEmail)),
    });
  } catch (e) {
    return fail(e);
  }
}
export async function POST(request) {
  let media = [],
    bucket;
  try {
    checkOrigin(request);
    const user = await requireUser(request),
      r = runtime();
    bucket = r.bucket;
    const { form, fields } = await readForm(request),
      slug = String(form.get('productSlug') || '');
    validateProduct(slug);
    const existing = await r.db
      .prepare('SELECT id FROM product_reviews WHERE product_slug = ? AND author_id = ?')
      .bind(slug, user.id)
      .first();
    if (existing)
      throw problem(
        'You already have a review for this product. Edit your existing review instead.',
        409,
      );
    const id = crypto.randomUUID(),
      now = new Date().toISOString();
    media = await saveMedia(form, bucket, id);
    await r.db
      .prepare(
        'INSERT INTO product_reviews (id, product_slug, author_id, name, role, rating, body, status, purchase_verified, media, version, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      )
      .bind(
        id,
        slug,
        user.id,
        fields.name,
        fields.role,
        fields.rating,
        fields.body,
        'pending',
        0,
        JSON.stringify(media),
        1,
        now,
        now,
      )
      .run();
    return json({ message: 'Your review was submitted for approval.', id }, 201);
  } catch (e) {
    if (bucket && media.length) await Promise.all(media.map((m) => bucket.delete(m.key)));
    return fail(e);
  }
}
