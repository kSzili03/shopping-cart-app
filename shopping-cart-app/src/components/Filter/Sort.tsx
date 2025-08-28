import React from 'react';
import { useFilter } from '../../context/FilterContext';

/**
 * Sort Component
 * 
 * Dropdown to select product sorting order by price:
 * Low to High (asc) or High to Low (desc)
 */
const Sort: React.FC = () => {
  const { sortOrder, setSortOrder } = useFilter();

  // Update the sort order in the filter context
  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSortOrder(event.target.value as 'asc' | 'desc');
  };

  return (
    <div className="w-auto">
      <select
        className="form-select form-select-lg bg-light"
        onChange={handleSortChange}
        value={sortOrder}
        aria-label="Sort products by price" // Accessibility improvement
      >
        <option value="asc">Price: Low to High</option>
        <option value="desc">Price: High to Low</option>
      </select>
    </div>
  );
};

export default Sort;
