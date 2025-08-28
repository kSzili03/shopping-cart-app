import React from 'react';
import { useFilter } from '../../context/FilterContext';

/**
 * ResetFilters Component
 * 
 * Renders a button that resets all active product filters when clicked.
 */
const ResetFilters: React.FC = () => {
  const { resetFilters } = useFilter(); // Access resetFilters from FilterContext

  return (
    <div className="mb-4">
      <button
        className="btn btn-outline-dark btn-lg w-100 mt-2"
        onClick={resetFilters} // Reset all filters
        aria-label="Reset all filters" // Accessibility improvement
      >
        Reset Filters
      </button>
    </div>
  );
};

export default ResetFilters;
