import React, { createContext, useState, useContext, type ReactNode } from 'react';
import type { Product } from '../types/Product/Product';         // Type definition for Product
import type { CartContextType } from '../types/Cart/Cart'; // Type definitions for Cart context
import type { CartItem } from '../types/Cart/CartItem'; // Type definitions for CartItem context

/**
 * CartContext
 *
 * React context for managing the shopping cart state across the application.
 * Provides access to cart items, total price, and actions to manipulate the cart.
 */
const CartContext = createContext<CartContextType | undefined>(undefined);

/**
 * Component: CartProvider
 *
 * Provides CartContext to child components. Manages the cart state and
 * exposes functions to add, remove, and update products in the cart.
 *
 * Props:
 * - children: ReactNode elements that will have access to the CartContext.
 */
export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // State to hold the list of items in the cart
  const [cart, setCart] = useState<CartItem[]>([]);

  /**
   * Function: addToCart
   * Adds a product to the cart. If the product already exists,
   * increments its quantity by 1.
   */
  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.product.id === product.id);

      if (existingProduct) {
        // Increment quantity if product already exists
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      // Add new product to cart with quantity 1
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  /**
   * Function: removeFromCart
   * Removes a product from the cart based on its ID.
   */
  const removeFromCart = (productId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  /**
   * Function: updateQuantity
   * Updates the quantity of a specific product in the cart.
   */
  const updateQuantity = (productId: number, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  /**
   * Calculate total price of all items in the cart
   */
  const totalPrice = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, totalPrice }}>
      {children} {/* Render children components with access to CartContext */}
    </CartContext.Provider>
  );
};

/**
 * Hook: useCart
 *
 * Custom hook to access CartContext values in other components.
 * Ensures that the hook is used within a CartProvider.
 *
 * Returns:
 * - CartContextType object containing cart state and actions.
 */
export const useCart = (): CartContextType => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
};
