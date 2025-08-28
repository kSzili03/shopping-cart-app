import React from 'react';
import type { ProductRatingProps } from '../../../types/Product/Review/Rating';

/**
 * Component: ProductRating
 *
 * Displays a product's rating using star icons and shows the numeric rating
 * along with the total number of reviews.
 *
 * Props:
 * - rating: Average rating of the product (0–5)
 * - count: Number of reviews for the product
 */
const ProductRating: React.FC<ProductRatingProps> = ({ rating, count }) => {
  // Calculate the number of full stars, half star, and empty stars
  const fullStars = Math.floor(rating);                          // Number of full stars
  const halfStar = rating % 1 >= 0.5;                            // Determine if a half star is needed
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);         // Remaining stars are empty

  return (
    <div
      className="d-flex align-items-center text-warning"            // Flex container for star icons
      aria-label={`${rating.toFixed(1)} out of 5 stars based on ${count} reviews`} // Accessibility label
      style={{ fontWeight: 600, fontSize: '1.25rem' }}             // Styling for the container
    >
      {/* Render full stars */}
      {[...Array(fullStars)].map((_, i) => (
        <i key={`full-${i}`} className="bi bi-star-fill me-1"></i> // Full star icon
      ))}

      {/* Render half star if applicable */}
      {halfStar && <i className="bi bi-star-half me-1"></i>}       {/*Half star icon*/}

      {/* Render empty stars */}
      {[...Array(emptyStars)].map((_, i) => (
        <i key={`empty-${i}`} className="bi bi-star me-1"></i>      // Empty star icon
      ))}

      {/* Numeric rating display */}
      <span className="ms-2 text-dark" style={{ fontSize: '1rem', fontWeight: '700' }}>
        {rating.toFixed(1)} ★
      </span>

      {/* Review count display */}
      <small className="text-muted ms-3" style={{ fontSize: '0.9rem', fontWeight: 400 }}>
        ({count} reviews)
      </small>
    </div>
  );
};

export default ProductRating;
