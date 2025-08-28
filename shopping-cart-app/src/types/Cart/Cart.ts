import type { Product } from '../Product/Product'; // Import Product separately
import type { CartItem } from './CartItem';  // Import CartItem separately

/**
 * Interface: CartContextType
 *
 * Defines the structure and available actions of the CartContext.
 * This context manages the shopping cart state and provides
 * functions to add, remove, or update items in the cart.
 *
 * Properties:
 * - cart: Array of CartItem objects currently in the cart.
 * - addToCart: Function to add a product to the cart.
 * - removeFromCart: Function to remove a product from the cart by its ID.
 * - updateQuantity: Function to update the quantity of a specific product.
 * - totalPrice: Total price of all items currently in the cart.
 */
export interface CartContextType {
  cart: CartItem[];                                  // Current list of items in the cart
  addToCart: (product: Product) => void;             // Adds a product to the cart
  removeFromCart: (productId: number) => void;       // Removes a product from the cart by ID
  updateQuantity: (productId: number, quantity: number) => void; // Updates product quantity
  totalPrice: number;                                // Total price of all cart items
}
