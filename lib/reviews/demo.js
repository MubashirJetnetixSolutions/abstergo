// These are labeled examples for previewing the section, never real testimonials.
export function demoReviews(product) {
  return [
    {
      id: 'example-1',
      name: 'Example customer',
      role: 'Sample feedback',
      rating: 5,
      text: `This is an example of a detailed review for ${product.name}. Customers can describe their experience, give a star rating and share what matters to them.`,
      updatedAt: '2026-11-12T12:00:00Z',
    },
    {
      id: 'example-2',
      name: 'Example customer',
      role: 'Sample feedback',
      rating: 4,
      text: 'This sample shows how a balanced customer review appears. Live feedback for this product will be displayed here after it has been approved.',
      updatedAt: '2026-11-10T12:00:00Z',
    },
  ].map((review) => ({
    ...review,
    status: 'published',
    purchaseVerified: false,
    version: 1,
    media: [],
    canEdit: false,
    canDelete: false,
    canModerate: false,
    example: true,
  }));
}

export function publishedReviews(reviews, rating = 0, sort = 'newest') {
  return reviews
    .filter((review) => review.status === 'published' && (!rating || review.rating === rating))
    .sort((a, b) =>
      sort === 'highest'
        ? b.rating - a.rating || Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
        : sort === 'lowest'
          ? a.rating - b.rating || Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
          : Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
    );
}
