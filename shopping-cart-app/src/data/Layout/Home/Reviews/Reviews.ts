import type { CustomerReview } from '../../../../types/Layout/Home/Review/Review';

/**
 * Array: reviews
 *
 * Contains example customer testimonials for display on the homepage.
 * Each object represents a single testimonial, including:
 * - name: Name of the customer providing the testimonial
 * - text: The feedback or comment given by the customer
 *
 * This array is intended to provide social proof and highlight
 * positive customer experiences, helping to build trust with visitors.
 */
export const reviews: CustomerReview[] = [
  { name: 'Anna K.', text: 'Amazing quality & super fast delivery!' },
  { name: 'Marius T.', text: 'Customer support was beyond expectations.' },
  { name: 'Laura P.', text: 'Stylish and useful products. Loved it!' },
];
