import React from 'react';
import type { ProductPageProps } from '../../types/Product/ProductPage';
import ProductDetail from './ProductDetail';     // Component to display detailed product information
import ProductFeatures from './Features/Features'; // Component to display key product features
import ProductReviews from './Reviews/Reviews';   // Component to display customer reviews
import { features } from '../../data/Layout/Product/Features/Features'; // Import features from data file
import { reviews } from '../../data/Layout/Product/Reviews/Reviews';   // Import reviews from data file

/**
 * Component: ProductPage
 *
 * Renders the full product page including:
 * - Product details
 * - Key features
 * - Customer reviews
 * - Back navigation button
 *
 * Props:
 * - product: The product object containing its information
 * - onClose: Callback function to navigate back or close the product page
 */
const ProductPage: React.FC<ProductPageProps> = ({ product, onClose }) => {

  // Calculate average rating from all reviews
  const averageRating =
    (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length) || 0;

  return (
    <div
      className="container my-5 p-4 bg-light rounded shadow-sm"
      style={{ maxWidth: 900 }}
    >
      {/* Back button */}
      <button
        className="btn btn-outline-dark btn-lg rounded-pill mb-4"
        onClick={onClose}
        style={{ width: 100 }}
      >
        &larr; Back
      </button>

      {/* Product details section */}
      <ProductDetail
        product={product}
        averageRating={averageRating}
        reviewCount={reviews.length}
      />

      {/* Horizontal separator */}
      <hr className="my-5" />

      {/* Product features section */}
      <ProductFeatures features={features} />

      {/* Horizontal separator */}
      <hr className="my-5" />

      {/* Customer reviews section */}
      <ProductReviews reviews={reviews} />
    </div>
  );
};

export default ProductPage;
