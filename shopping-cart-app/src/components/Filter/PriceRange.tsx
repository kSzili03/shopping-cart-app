import React from 'react';
import { useFilter } from '../../context/FilterContext';

/**
 * PriceCategory Component
 * 
 * Renders a list of price range buttons that allow users to filter products by price.
 */
const PriceCategory: React.FC = () => {
  const { priceRanges, selectedPriceRange, setSelectedPriceRange } = useFilter();

  return (
    <div className="list-group mb-4 text-center">
      {priceRanges.map((range) => (
        <button
          key={range.label} // Unique key for each range
          className={`list-group-item list-group-item-action list-group-item-light ${selectedPriceRange === range.label ? 'active' : ''}`}
          onClick={() => setSelectedPriceRange(range.label)} // Update selected range
          aria-pressed={selectedPriceRange === range.label} // Accessibility for screen readers
        >
          {range.label}
        </button>
      ))}
    </div>
  );
};

export default PriceCategory;
