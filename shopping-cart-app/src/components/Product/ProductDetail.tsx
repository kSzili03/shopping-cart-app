import React from 'react';
import type { ProductDetailProps } from '../../types/Product/ProductDetail';
import { useCart } from '../../context/CartContext'; // Access cart state and actions
import ProductRating from '../Product/Reviews/Rating';         // Component to display product rating and review count

/**
 * Component: ProductDetail
 *
 * Displays detailed information for a single product, including image, title, price,
 * description, rating, and cart interaction controls.
 *
 * Props:
 * - product: The product object containing all necessary details.
 * - averageRating: Average rating of the product based on customer reviews.
 * - reviewCount: Total number of reviews for the product.
 */
const ProductDetail: React.FC<ProductDetailProps> = ({ product, averageRating, reviewCount }) => {
  // Destructure cart context to handle cart state and actions
  const { cart, addToCart, updateQuantity } = useCart();
  // Check if this product is already in the cart
  const cartItem = cart.find(item => item.product.id === product.id);

  return (
    <div className="row g-4">
      {/* Product Image Section */}
      <div className="col-12 col-md-5">
        <img
          src={product.image}
          alt={product.title}  // Accessibility: descriptive alt text
          className="img-fluid rounded border shadow-sm"
          style={{ maxHeight: '350px', objectFit: 'cover', width: '100%' }}
        />
      </div>

      {/* Product Details Section */}
      <div className="col-12 col-md-7 d-flex flex-column">
        {/* Product Title and Price */}
        <div
          className="d-flex justify-content-between align-items-center mb-3"
          style={{ borderBottom: '2px solid #6c757d', paddingBottom: '0.5rem' }}
        >
          <h1 className="h3 fw-bold text-truncate mb-0" title={product.title}>
            {product.title}
          </h1>
          <strong className="text-success fs-4">${product.price.toFixed(2)}</strong>
        </div>

        {/* Product Rating Display */}
        <div className="mb-3">
          <ProductRating rating={averageRating} count={reviewCount} />
        </div>

        {/* Product Description */}
        <p className="text-secondary flex-grow-1">{product.description}</p>

        {/* Cart Interaction Section */}
        <div className="mt-auto">
          {cartItem ? (
            // If product is in the cart, show quantity controls
            <div className="d-flex align-items-center gap-3 flex-wrap">
              {/* Decrease quantity button */}
              <button
                className="btn btn-outline-secondary rounded-circle"
                style={{ width: 40, height: 40 }}
                onClick={() => updateQuantity(product.id, Math.max(1, cartItem.quantity - 1))}
                aria-label="Decrease quantity"
              >
                &minus;
              </button>

              {/* Display current quantity */}
              <span className="fw-semibold fs-5 text-secondary">{cartItem.quantity}</span>

              {/* Increase quantity button */}
              <button
                className="btn btn-outline-secondary rounded-circle"
                style={{ width: 40, height: 40 }}
                onClick={() => updateQuantity(product.id, cartItem.quantity + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>

              {/* Disabled "In Cart" button */}
              <button
                className="btn btn-outline-dark btn-lg rounded-pill ms-auto px-4"
                onClick={() => addToCart(product)}
                disabled
              >
                <i className="bi bi-bag-plus me-2"></i>In Cart
              </button>
            </div>
          ) : (
            // Add to cart button for products not in cart
            <button
              className="btn btn-outline-dark btn-lg rounded-pill w-100"
              onClick={() => addToCart(product)}
            >
              <i className="bi bi-bag-plus me-2"></i> Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
