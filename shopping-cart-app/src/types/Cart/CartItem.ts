import type { Product } from '../Product/Product';

/**
 * Interface: CartItem
 *
 * Represents a single item in the shopping cart, including
 * the associated product and its quantity.
 *
 * Properties:
 * - product: The product object added to the cart.
 * - quantity: The number of units of this product in the cart.
 */
export interface CartItem {
  product: Product;  // Product object associated with the cart item
  quantity: number;  // Quantity of the product in the cart
}

/**
 * Props: CartItemProps
 *
 * Defines the expected properties for the CartItem component.
 *
 * Properties:
 * - item: The cart item object containing the product details and quantity.
 * - removeFromCart: Callback function to remove a specific product from the cart.
 * - updateQuantity: Callback function to adjust the quantity of a product in the cart.
 */
export interface CartItemProps {
  item: CartItem;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
}
