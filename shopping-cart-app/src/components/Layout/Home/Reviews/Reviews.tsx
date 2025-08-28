import React from 'react';
import { reviews } from '../../../../data/Layout/Home/Reviews/Reviews';

/**
 * Component: ReviewsList
 *
 * Renders the customer testimonials section.
 */
const ReviewsList: React.FC = () => {
  return (
    <div className="mt-5">
      <div className="text-center mb-4">
        <h3 className="fw-bold text-dark">Customer Love</h3>
      </div>
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {reviews.map(review => (
          <div className="col" key={review.name}>
            <div className="text-center p-4 rounded-4 h-100 shadow-sm bg-light">
              <p className="fst-italic text-muted">“{review.text}”</p>
              <p className="fw-semibold text-end text-dark mb-0">— {review.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsList;
