import type { PriceRange } from '../../types/Filter/PriceRange';

/**
 * Array: priceRanges
 *
 * Contains predefined price ranges used for product filtering in the shop.
 * Each object represents a single range, including:
 * - label: Text label displayed in the UI (e.g., "Under $20")
 * - min: Minimum price value for the range (inclusive)
 * - max: Maximum price value for the range (exclusive unless Infinity)
 *
 * This array allows customers to quickly filter products by price brackets,
 * improving usability and navigation on the product listing pages.
 */
export const priceRanges: PriceRange[] = [
  { label: 'Under $20', min: 0, max: 20 },
  { label: '$20 - $50', min: 20, max: 50 },
  { label: '$50 - $100', min: 50, max: 100 },
  { label: '$100 - $200', min: 100, max: 200 },
  { label: 'Over $200', min: 200, max: Infinity },
];
