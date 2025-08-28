import type { Product } from './Product';

/**
 * Type: ProductPageProps
 *
 * Defines the props expected by a component that displays detailed
 * information for a single product.
 *
 * Properties:
 * - product: The product object containing all relevant product details.
 * - onClose: Callback function invoked when the user closes the product page.
 */
export type ProductPageProps = {
  product: Product;   // Product details to display
  onClose: () => void; // Function to handle closing the product page
};
