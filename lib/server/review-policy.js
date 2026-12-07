export function permissions(user, review, ownerEmail) {
  const owner = !!user && !!ownerEmail && user.email.toLowerCase() === ownerEmail.toLowerCase();
  return {
    isOwner: owner,
    canEdit: !!user && user.id === review.author_id,
    canDelete: owner,
    canModerate: owner,
  };
}
export function canRead(user, review, ownerEmail) {
  return (
    !review.deleted_at &&
    (review.status === 'published' ||
      permissions(user, review, ownerEmail).canEdit ||
      permissions(user, review, ownerEmail).isOwner)
  );
}
export function validateReview(fields) {
  const name = String(fields.name || '').trim(),
    role = String(fields.role || '').trim(),
    body = String(fields.review || '').trim(),
    rating = Number(fields.rating);
  if (
    !name ||
    name.length > 80 ||
    !role ||
    role.length > 100 ||
    body.length < 20 ||
    body.length > 2500 ||
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5
  )
    throw Object.assign(
      new Error(
        'Enter your name, professional role, a rating from 1 to 5 and a review of 20–2,500 characters.',
      ),
      { status: 400 },
    );
  return { name, role, body, rating };
}
export function checkOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin)
    throw Object.assign(new Error('This action must be made from this website.'), { status: 403 });
}
