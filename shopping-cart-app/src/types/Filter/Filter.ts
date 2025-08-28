import type { Product } from '../Product/Product'; // Importing Product type
import type { PriceRange } from './PriceRange';    // Importing PriceRange type

/**
 * Interface: FilterContextType
 *
 * Defines the structure and available values/functions of the FilterContext.
 * This context manages product filtering, searching, category selection,
 * price range selection, sorting, resetting filters, loading, and error states.
 *
 * Properties:
 * - filteredProducts: Array of products filtered according to current filters.
 * - searchQuery: Current search query entered by the user.
 * - selectedCategory: Category currently selected for filtering.
 * - categories: List of all available product categories.
 * - selectedPriceRange: Currently selected price range label.
 * - priceRanges: Array of predefined price ranges.
 * - sortOrder: Current sorting order for products ('asc' or 'desc').
 * - setSearchQuery: Function to update the search query.
 * - setSelectedCategory: Function to update the selected category.
 * - setSelectedPriceRange: Function to update the selected price range.
 * - setSortOrder: Function to update the sort order.
 * - resetFilters: Function to reset all filters to their default values.
 * - loading: Indicates if the products are currently being loaded from API.
 * - error: Holds any error message encountered during product fetching.
 */
export interface FilterContextType {
  filteredProducts: Product[];                     // Filtered products based on current criteria
  searchQuery: string;                             // Current search query
  selectedCategory: string;                        // Currently selected category
  categories: string[];                            // Available categories
  selectedPriceRange: string;                      // Selected price range label
  priceRanges: PriceRange[];                       // Predefined price ranges
  sortOrder: 'asc' | 'desc';                       // Current sort order
  setSearchQuery: (query: string) => void;        // Updates search query
  setSelectedCategory: (category: string) => void;// Updates selected category
  setSelectedPriceRange: (range: string) => void; // Updates selected price range
  setSortOrder: (order: 'asc' | 'desc') => void;  // Updates sort order
  resetFilters: () => void;                        // Resets all filters to default
  loading: boolean;                                // Loading state for product fetching
  error: string | null;                            // Error message, if any
}
