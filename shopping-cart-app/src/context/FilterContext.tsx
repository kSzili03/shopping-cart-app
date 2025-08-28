import React, { createContext, useState, useContext, useEffect, useMemo, type ReactNode } from 'react';
import type { Product } from '../types/Product/Product';
import type { FilterContextType } from '../types/Filter/Filter';
import { fetchProducts } from '../services/productService';
import { priceRanges } from '../data/Filter/PriceRanges';

/**
 * FilterContext
 *
 * React context for managing product filtering, searching, category selection,
 * price range selection, sorting, loading state, and error state throughout the application.
 */
const FilterContext = createContext<FilterContextType | undefined>(undefined);

/**
 * Component: FilterProvider
 *
 * Provides FilterContext to child components. Manages state and logic related
 * to product filtering, searching, sorting, and category selection.
 *
 * Props:
 * - children: ReactNode elements that will have access to this context.
 */
export const FilterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // State to store all products fetched from the API
  const [products, setProducts] = useState<Product[]>([]);

  // State to store filtered products based on user input
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  // State to store the current search query
  const [searchQuery, setSearchQuery] = useState<string>('');

  // State to store the currently selected product category
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  // State to store all available product categories
  const [categories, setCategories] = useState<string[]>([]);

  // State to store the currently selected price range
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('');

  // State to manage sorting order ('asc' = ascending, 'desc' = descending)
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Loading and error states
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * useEffect: Load products from API on component mount
   * - Fetches product data
   * - Sets products state
   * - Extracts unique categories
   * - Handles loading and error states
   */
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProducts();
        setProducts(data);

        // Extract unique categories from fetched products
        const uniqueCategories = Array.from(new Set(data.map((p) => p.category)));
        setCategories(uniqueCategories);
      } catch (err) {
        console.error('Error loading products:', err);
        setError('Failed to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  /**
   * useMemo: Compute filtered products efficiently
   * Dependencies: searchQuery, selectedCategory, selectedPriceRange, products, sortOrder
   */
  const filteredProductsMemo = useMemo(() => {
    let filtered = products;

    // Filter products by search query
    if (searchQuery) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter products by selected category
    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Filter products by selected price range
    if (selectedPriceRange) {
      const range = priceRanges.find((r) => r.label === selectedPriceRange);
      if (range) {
        filtered = filtered.filter((p) => p.price >= range.min && p.price <= range.max);
      }
    }

    // Sort products by price
    filtered = filtered.sort((a, b) => (sortOrder === 'asc' ? a.price - b.price : b.price - a.price));

    return filtered;
  }, [products, searchQuery, selectedCategory, selectedPriceRange, sortOrder]);

  /**
   * useEffect: Update filteredProducts state whenever filteredProductsMemo changes
   */
  useEffect(() => {
    setFilteredProducts(filteredProductsMemo);
  }, [filteredProductsMemo]);

  /**
   * Function: resetFilters
   * Resets all filtering and sorting options to their default values
   */
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedPriceRange('');
    setSortOrder('asc');
  };

  return (
    <FilterContext.Provider value={{
      filteredProducts,
      searchQuery,
      selectedCategory,
      categories,
      selectedPriceRange,
      priceRanges,
      sortOrder,
      setSearchQuery,
      setSelectedCategory,
      setSelectedPriceRange,
      setSortOrder,
      resetFilters,
      loading,
      error,
    }}>
      {children}  {/* Render children components with access to FilterContext */}
    </FilterContext.Provider>
  );
};

/**
 * Hook: useFilter
 *
 * Custom hook to access the FilterContext in any component.
 * Ensures that the hook is used within a FilterProvider.
 *
 * Returns:
 * - FilterContextType object with filtering state, functions, loading, and error.
 */
export const useFilter = (): FilterContextType => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilter must be used within a FilterProvider');
  }
  return context;
};
