import type { Product } from './Product';

/**
 * Type: ProductCardProps
 *
 * Defines the props expected by a component that renders
 * a summary card for a single product.
 *
 * Properties:
 * - product: The product object containing key information such as title, price, and image.
 * - onSelectProduct: Callback function invoked when the user selects or clicks on the product card.
 */
export type ProductCardProps = {
  product: Product;                                // Product object with essential details
  onSelectProduct: (product: Product) => void;    // Callback triggered upon product selection
};
