import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import ProductPage from '../Product/ProductPage';
import type { Product } from '../../types/Product/Product';

/**
 * Cart Component
 * 
 * Displays all products added to the cart, allows quantity adjustments, removal,
 * and provides a total price summary. Clicking a product opens its detailed view.
 */
const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // If a product is selected, render the detailed ProductPage view
  if (selectedProduct) {
    return (
      <ProductPage
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)} // Close the product detail page
      />
    );
  }

  return (
    <div className="container py-5">
      {/* Header Section */}
      <div className="text-center mb-5 px-3 px-md-5">
        <i className="bi bi-basket-fill display-4 text-warning mb-3"></i>
        <h1 className="display-5 fw-bold">Your Shopping Cart</h1>
        <p className="fs-5 text-muted" style={{ maxWidth: '800px', margin: '0 auto' }}>
          Review the products you've selected. You can update quantities or remove items anytime.
          When you're ready, proceed to checkout and complete your order effortlessly.
        </p>
      </div>

      {/* Cart Items Container */}
      <div className="card card-body shadow-sm bg-light border-0 rounded-4">
        {cart.length === 0 ? (
          // Empty cart message
          <div className="text-center text-muted">
            <i className="bi bi-cart-x display-4"></i>
            <p className="fs-5 mt-2">Your cart is currently empty.</p>
          </div>
        ) : (
          <>
            {/* List of Cart Items */}
            <ul className="list-group list-group-flush">
              {cart.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="list-group-item d-flex justify-content-between align-items-center bg-light"
                >
                  {/* Product preview: image + title + price */}
                  <div
                    className="d-flex gap-3 align-items-center"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedProduct(product)} // Open ProductPage on click
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="img-fluid"
                      style={{
                        width: '60px',
                        height: '60px',
                        objectFit: 'cover',
                        borderRadius: '8px',
                      }}
                    />
                    <div>
                      <strong>{product.title}</strong>
                      <small className="text-muted d-block">${product.price}</small>
                    </div>
                  </div>

                  {/* Quantity controls and remove button */}
                  <div className="d-flex align-items-center gap-2">
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => updateQuantity(product.id, Math.max(1, quantity - 1))}
                      aria-label={`Decrease quantity of ${product.title}`}
                    >
                      −
                    </button>
                    <span>{quantity}</span>
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      aria-label={`Increase quantity of ${product.title}`}
                    >
                      +
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Remove ${product.title} from cart`}
                    >
                      ×
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            {/* Cart Summary */}
            <div className="d-flex justify-content-between mt-4">
              <h5>Total: ${totalPrice.toFixed(2)}</h5>
            </div>

            {/* Proceed to checkout */}
            <button className="btn btn-outline-dark btn-lg w-100 mt-3">
              <i className="bi bi-box-arrow-right me-2 text-success"></i>
              Proceed to Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
