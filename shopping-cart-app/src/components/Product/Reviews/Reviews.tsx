import React from 'react';
import type { ProductReviewsProps } from '../../../types/Product/Review/Review';

/**
 * Component: ProductReviews
 *
 * Displays a list of customer reviews for a product, including:
 * - Reviewer name
 * - Star rating
 * - Review comment
 *
 * Props:
 * - reviews: Array of review objects containing id, author, rating, and comment
 */
const ProductReviews: React.FC<ProductReviewsProps> = ({ reviews }) => (
  <section className="mt-5">
    {/* Section Header */}
    <h3
      className="fw-semibold mb-4 text-break"
      style={{
        color: '#222',                      // Dark text color
        borderBottom: '2px solid #6c757d',  // Bottom border under the header
        paddingBottom: '0.5rem',            // Padding for visual spacing
      }}
    >
      Customer Reviews
    </h3>

    {/* Iterate over reviews and display each one */}
    {reviews.map((review) => (
      <div
        key={review.id}  // Unique key for React rendering
        className="mb-4 pb-3 text-break"
        style={{
          color: '#444',                     // Slightly lighter text color
          borderBottom: '1px solid #dee2e6', // Bottom border to separate reviews visually
        }}
      >
        {/* Review Header: Author and Star Rating */}
        <div className="d-flex justify-content-between align-items-center mb-2">
          <strong className="text-success text-break mw-50">
            {review.author} {/* Reviewer name */}
          </strong>

          {/* Star rating display */}
          <span
            className="text-warning"
            aria-label={`${review.rating} stars`} // Accessibility label
            role="img"                             // Role for screen readers
            style={{
              fontSize: '1.2rem',                 // Slightly larger font for stars
              letterSpacing: '0.1rem',            // Spacing between stars
              whiteSpace: 'nowrap',               // Prevent line breaks
            }}
          >
            {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)} {/* Filled and empty stars */}
          </span>
        </div>

        {/* Review Comment */}
        <p className="mb-0 text-break" style={{ fontSize: '1rem', lineHeight: 1.5 }}>
          {review.comment} {/* Display the review content */}
        </p>
      </div>
    ))}
  </section>
);

export default ProductReviews;
