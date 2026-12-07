import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../lib/products.js';
import { loomicProducts } from '../lib/content/loomic-products.js';
import { reviewProductKey, reviewProductPath, findReviewProduct } from '../lib/reviews/catalog.js';
import { demoReviews, publishedReviews } from '../lib/reviews/demo.js';

test('every laptop and Loomic product has a distinct review scope', () => {
  const catalog = [...products, ...loomicProducts];
  const keys = catalog.map(reviewProductKey);
  assert.equal(new Set(keys).size, catalog.length);
  for (const product of catalog)
    assert.equal(findReviewProduct(reviewProductKey(product)), product);
  assert.equal(findReviewProduct('abstergo-999'), undefined);
  assert.equal(findReviewProduct('missing-product'), undefined);
  assert.equal(findReviewProduct(null), undefined);
});
test('review sign-in returns to the correct product type', () => {
  assert.equal(reviewProductPath(products[0]), '/products/1');
  assert.equal(reviewProductPath(loomicProducts[0]), '/loomic/voltis-power-ultra');
});
test('preview feedback is explicitly an example and never purchase verified', () => {
  for (const product of [products[0], loomicProducts[0]]) {
    for (const review of demoReviews(product)) {
      assert.equal(review.example, true);
      assert.equal(review.purchaseVerified, false);
      assert.equal(review.canModerate, false);
      assert.equal(review.canEdit, false);
    }
  }
});
test('published feedback filters and sorts without mutating the source', () => {
  const reviews = [
    { id: 'old', rating: 5, status: 'published', updatedAt: '2026-01-01' },
    { id: 'new', rating: 4, status: 'published', updatedAt: '2026-02-01' },
    { id: 'private', rating: 1, status: 'pending', updatedAt: '2026-03-01' },
  ];
  assert.deepEqual(
    publishedReviews(reviews).map((r) => r.id),
    ['new', 'old'],
  );
  assert.deepEqual(
    publishedReviews(reviews, 5).map((r) => r.id),
    ['old'],
  );
  assert.deepEqual(
    publishedReviews(reviews, 0, 'highest').map((r) => r.id),
    ['old', 'new'],
  );
  assert.deepEqual(
    publishedReviews(reviews, 0, 'lowest').map((r) => r.id),
    ['new', 'old'],
  );
  assert.equal(publishedReviews(reviews, 1).length, 0);
  assert.equal(reviews[0].id, 'old');
});
