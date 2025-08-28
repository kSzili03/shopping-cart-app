import type { ProductReview } from '../../../../types/Product/Review/Review';

/**
 * Array: reviews
 *
 * Contains example customer reviews for a product.
 * Each object represents a single review, including:
 * - id: Unique identifier for the review
 * - author: Name of the customer who wrote the review
 * - rating: Numerical rating given by the customer (typically 1-5)
 * - comment: Textual feedback from the customer
 *
 * This array is intended for display on the product page to provide
 * social proof and help potential buyers make informed decisions.
 */
export const reviews: ProductReview[] = [
  { id: 1, author: 'Anna', rating: 5, comment: 'Perfect product, highly recommend!' },
  { id: 2, author: 'John', rating: 4, comment: 'Good value for money.' },
  { id: 3, author: 'Mark', rating: 3, comment: 'It works as expected.' },
];
