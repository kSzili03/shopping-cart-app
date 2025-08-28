import React from 'react';
import { useFilter } from '../../context/FilterContext';

/**
 * Category Component
 * 
 * Displays a list of category buttons allowing users to filter products by category.
 */
const Category: React.FC = () => {
  const { categories, selectedCategory, setSelectedCategory } = useFilter();

  return (
    <div className="list-group mb-4 text-center">
      {categories.map((category) => (
        <button
          key={category} // Unique key for each category
          className={`list-group-item list-group-item-action list-group-item-light ${
            selectedCategory === category ? 'active' : ''
          }`}
          onClick={() => setSelectedCategory(category)} // Set selected category on click
          aria-pressed={selectedCategory === category} // Accessibility: indicates active button
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default Category;
