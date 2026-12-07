// All storefront prices use the product record so cards and detail pages agree.
export function formatPrice(product) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: product.currency || 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(product.price);
}
