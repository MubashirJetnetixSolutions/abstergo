import { products } from '../products.js';
import { getLoomicProduct } from '../content/loomic-products.js';

// Preserve Loomic's existing keys; namespace laptop keys to avoid collisions.
export function reviewProductKey(product) {
  return product.slug || `abstergo-${product.id}`;
}

export function findReviewProduct(key) {
  if (typeof key !== 'string') return undefined;
  if (/^abstergo-[1-9]\d*$/.test(key)) {
    return products.find((product) => `abstergo-${product.id}` === key);
  }
  return getLoomicProduct(key);
}

export function reviewProductPath(product) {
  return product.slug ? `/loomic/${product.slug}` : `/products/${product.id}`;
}
