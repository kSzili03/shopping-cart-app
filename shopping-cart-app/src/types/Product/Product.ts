/**
 * Interface: Product
 *
 * Represents the structure of a product object within the application.
 *
 * Properties:
 * - id: Unique identifier for the product.
 * - title: Name or title of the product.
 * - price: Price of the product in numeric format (e.g., USD).
 * - description: Detailed textual description of the product.
 * - image: URL or file path to the product's image.
 * - category: Product category classification (e.g., electronics, clothing).
 */
export interface Product {
  id: number;           // Unique product identifier
  title: string;        // Product name or title
  price: number;        // Numeric product price
  description: string;  // Detailed product description
  image: string;        // URL or path to product image
  category: string;     // Product category
}
