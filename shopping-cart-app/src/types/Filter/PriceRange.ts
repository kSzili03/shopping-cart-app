/**
 * Interface: PriceRange
 *
 * Represents a predefined price range for filtering products.
 *
 * Properties:
 * - label: Display label for the price range (e.g., "Under $20").
 * - min: Minimum price in the range.
 * - max: Maximum price in the range.
 */
export interface PriceRange {
  label: string;  // Display label for the price range
  min: number;    // Minimum price in the range
  max: number;    // Maximum price in the range
}
