/**
 * Type: ProductRatingProps
 *
 * Defines the props expected by the ProductRating component.
 *
 * Properties:
 * - rating: Average rating of the product, typically on a scale from 1 to 5.
 * - count: Total number of reviews submitted for the product.
 */
export type ProductRatingProps = {
  rating: number; // Average product rating (1-5)
  count: number;  // Total number of product reviews
};
