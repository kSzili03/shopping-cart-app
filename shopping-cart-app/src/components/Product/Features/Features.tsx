import React from 'react';
import type { ProductFeaturesProps } from '../../../types/Product/Feature/Features';

/**
 * Component: ProductFeatures
 *
 * Displays a list of key features for a product.
 *
 * Props:
 * - features: Array of strings representing the product's features
 */
const ProductFeatures: React.FC<ProductFeaturesProps> = ({ features }) => (
  <section className="mt-4">
    {/* Section Heading */}
    <h4
      className="fw-semibold mb-3"
      style={{
        borderBottom: '2px solid #6c757d', // Underline the heading
        paddingBottom: '0.5rem',           // Padding below the heading
        color: '#222',                     // Heading color
        wordBreak: 'break-word',           // Prevent text overflow
      }}
    >
      Features
    </h4>

    {/* Features List */}
    <ul className="list-unstyled ps-0">
      {features.map((feature, i) => (
        <li
          key={i} // Unique key for each feature
          className="d-flex align-items-center mb-2" // Flex layout for icon and text
          style={{ fontSize: '1.1rem', color: '#222', wordBreak: 'break-word' }}
        >
          {/* Check-circle icon for each feature */}
          <i
            className="bi bi-check-circle-fill me-3"
            style={{ color: '#198754', fontSize: '1.2rem', flexShrink: 0 }}
            aria-hidden="true" // Decorative icon, hidden from screen readers
          ></i>

          {/* Feature text */}
          <span className="flex-grow-1">{feature}</span>
        </li>
      ))}
    </ul>
  </section>
);

export default ProductFeatures;
