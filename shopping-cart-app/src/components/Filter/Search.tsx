import React from 'react';
import { useFilter } from '../../context/FilterContext';

/**
 * Search Component
 * 
 * Input field to filter products based on user-entered text.
 */
const Search: React.FC = () => {
  const { setSearchQuery } = useFilter(); // Access the setter from FilterContext

  // Handle input change and update search query in context
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="w-75">
      <input
        type="text"
        className="form-control form-control-lg text-center bg-light"
        placeholder="Search for products..."
        onChange={handleChange} // Update context state on typing
        aria-label="Search products" // Accessibility improvement for screen readers
      />
    </div>
  );
};

export default Search;
