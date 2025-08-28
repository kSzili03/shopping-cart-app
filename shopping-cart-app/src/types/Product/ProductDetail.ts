import type { Product } from './Product';

/**
 * Type: ProductDetailProps
 *
 * Defines the props expected by a component that displays
 * detailed information about a single product, including
 * ratings and review statistics.
 *
 * Properties:
 * - product: The product object containing comprehensive details.
 * - averageRating: The calculated average rating for the product (e.g., 1-5 scale).
 * - reviewCount: The total number of reviews submitted for the product.
 */
export type ProductDetailProps = {
  product: Product;      // Product object with detailed information
  averageRating: number; // Average rating of the product
  reviewCount: number;   // Total number of reviews
};
