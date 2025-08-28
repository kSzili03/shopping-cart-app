/**
 * Type: Review
 *
 * Represents a single product review submitted by a user.
 *
 * Properties:
 * - id: Unique identifier for the review.
 * - author: Name of the person who submitted the review.
 * - rating: Numeric rating assigned by the author (e.g., 1-5 stars).
 * - comment: Textual feedback or commentary provided by the author.
 */
export type ProductReview = {
  id: number;       // Unique review ID
  author: string;   // Name of the review author
  rating: number;   // Rating score
  comment: string;  // Review comment text
};

/**
 * Type: ProductReviewsProps
 *
 * Defines the props expected by a component that displays product reviews.
 *
 * Properties:
 * - reviews: Array of Review objects associated with a specific product.
 */
export type ProductReviewsProps = {
  reviews: ProductReview[]; // List of reviews for the product
};
