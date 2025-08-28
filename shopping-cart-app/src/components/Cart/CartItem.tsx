import React from 'react';
import type { CartItem, CartItemProps } from '../../types/Cart/CartItem';

/**
 * Component: CartItem
 *
 * Renders a single item in the shopping cart.
 * Displays the product title, price, quantity controls, and a remove button.
 *
 * Props:
 * - item: CartItem object containing product details and quantity
 * - removeFromCart: Callback function to remove the product from the cart
 * - updateQuantity: Callback function to update the product quantity in the cart
 */
const CartItem: React.FC<CartItemProps> = ({ item, removeFromCart, updateQuantity }) => {
  const { product, quantity } = item;

  return (
    <div className="d-flex justify-content-between align-items-center border-bottom py-3">
      {/* Product details */}
      <div>
        <h6 className="fw-semibold mb-1">{product.title}</h6>
        <small className="text-muted">${product.price.toFixed(2)}</small>
      </div>

      {/* Quantity controls and remove button */}
      <div className="d-flex align-items-center gap-2">
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => updateQuantity(product.id, quantity - 1)}
          aria-label={`Decrease quantity of ${product.title}`} // Accessibility label
        >
          −
        </button>

        <span className="fw-bold">{quantity}</span>

        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => updateQuantity(product.id, quantity + 1)}
          aria-label={`Increase quantity of ${product.title}`} // Accessibility label
        >
          +
        </button>

        <button
          className="btn btn-sm btn-danger"
          onClick={() => removeFromCart(product.id)}
          aria-label={`Remove ${product.title} from cart`} // Accessibility label
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
