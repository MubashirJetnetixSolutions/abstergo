import {
  runtime,
  requireUser,
  json,
  fail,
  problem,
  checkOrigin,
  readForm,
  saveMedia,
  findReview,
  permissions,
} from '../../../../lib/server/review-runtime';
export const dynamic = 'force-dynamic';
export async function PATCH(request, { params }) {
  let media = [],
    bucket;
  try {
    checkOrigin(request);
    const user = await requireUser(request),
      r = runtime();
    bucket = r.bucket;
    const { id } = await params,
      row = await findReview(r.db, id),
      access = permissions(user, row, r.ownerEmail),
      now = new Date().toISOString();
    if (request.headers.get('content-type')?.includes('application/json')) {
      if (!access.canModerate) throw problem('Only the site owner can moderate reviews.', 403);
      const data = await request.json();
      if (
        data.action !== 'approve' ||
        !Number.isInteger(data.version) ||
        typeof data.purchaseVerified !== 'boolean'
      )
        throw problem('Invalid moderation request.', 400);
      const result = await r.db
        .prepare(
          "UPDATE product_reviews SET status = 'published', purchase_verified = ?, version = version + 1, updated_at = ? WHERE id = ? AND version = ? AND deleted_at IS NULL",
        )
        .bind(data.purchaseVerified ? 1 : 0, now, id, data.version)
        .run();
      if (!result.meta.changes) throw problem('This review changed. Refresh and try again.', 409);
      return json({ message: 'Review published.' });
    }
    if (!access.canEdit) throw problem('Only the writer can edit this review.', 403);
    const { form, fields } = await readForm(request),
      version = Number(form.get('version'));
    if (!Number.isInteger(version) || version !== row.version)
      throw problem('This review changed. Refresh and try again.', 409);
    media = await saveMedia(form, bucket, id);
    const oldMedia = JSON.parse(row.media || '[]'),
      nextMedia = media.length ? media : oldMedia;
    const result = await r.db
      .prepare(
        "UPDATE product_reviews SET name = ?, role = ?, rating = ?, body = ?, status = 'pending', media = ?, version = version + 1, updated_at = ? WHERE id = ? AND author_id = ? AND version = ? AND deleted_at IS NULL",
      )
      .bind(
        fields.name,
        fields.role,
        fields.rating,
        fields.body,
        JSON.stringify(nextMedia),
        now,
        id,
        user.id,
        version,
      )
      .run();
    if (!result.meta.changes) throw problem('This review changed. Refresh and try again.', 409);
    return json({ message: 'Your changes were saved and are pending approval.' });
  } catch (e) {
    if (bucket && media.length) await Promise.all(media.map((m) => bucket.delete(m.key)));
    return fail(e);
  }
}
export async function DELETE(request, { params }) {
  try {
    checkOrigin(request);
    const user = await requireUser(request),
      r = runtime(),
      { id } = await params,
      row = await findReview(r.db, id);
    if (!permissions(user, row, r.ownerEmail).canDelete)
      throw problem('Only the site owner can remove reviews.', 403);
    const data = await request.json();
    if (data.version !== row.version)
      throw problem('This review changed. Refresh and try again.', 409);
    const now = new Date().toISOString(),
      result = await r.db
        .prepare(
          'UPDATE product_reviews SET deleted_at = ?, updated_at = ?, version = version + 1 WHERE id = ? AND version = ? AND deleted_at IS NULL',
        )
        .bind(now, now, id, data.version)
        .run();
    if (!result.meta.changes) throw problem('This review changed. Refresh and try again.', 409);
    return json({ message: 'Review removed.' });
  } catch (e) {
    return fail(e);
  }
}
