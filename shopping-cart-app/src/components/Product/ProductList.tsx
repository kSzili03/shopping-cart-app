import React, { useState } from 'react';
import ProductCard from './ProductCard';
import ProductPage from './ProductPage';
import { useFilter } from '../../context/FilterContext';
import Category from '../Filter/Category';
import Search from '../Filter/Search';
import PriceCategory from '../Filter/PriceRange';
import Sort from '../Filter/Sort';
import ResetFilters from '../Filter/Reset';
import type { Product } from '../../types/Product/Product';

/**
 * Component: ProductList
 *
 * Displays a catalog of products with filtering, sorting, and search functionalities.
 * - Users can select a product to view its detailed page.
 * - Filtering options include category, price range, and search query.
 * - Sorting options allow ordering products by different criteria.
 * - Loading, error, and empty states are handled elegantly.
 */
const ProductList: React.FC = () => {
  const { filteredProducts, loading, error } = useFilter();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  if (selectedProduct) {
    return (
      <ProductPage
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    );
  }

  return (
    <div className="container py-5">
      {/* Section Header */}
      <div className="text-center mb-5 px-3 px-md-5">
        <i className="bi bi-box-seam display-4 text-primary mb-3"></i>
        <h1 className="display-5 fw-bold text-dark">Discover Our Products</h1>
        <p className="fs-5 text-dark" style={{ maxWidth: '800px', margin: '0 auto' }}>
          Find your next favorite item — from essentials to hidden gems. Browse by category, set your price range,
          or just explore what catches your eye. Our product catalog is curated with care to delight you.
        </p>
      </div>

      <div className="row">
        {/* Sidebar with Filters */}
        <div className="col-md-3">
          <Category />
          <PriceCategory />
          <ResetFilters />
        </div>

        {/* Main Content */}
        <div className="col-md-9">
          <div className="d-flex justify-content-between mb-4 align-items-center">
            <Search />
            <Sort />
          </div>

          {/* Loading State */}
          {loading && (
            <div className="d-flex justify-content-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="text-center mt-5 text-danger">
              <i className="bi bi-exclamation-triangle display-4"></i>
              <p className="fs-5 mt-2">{error}</p>
            </div>
          )}

          {/* Products Grid */}
          {!loading && !error && (
            <>
              {filteredProducts.length > 0 ? (
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
                  {filteredProducts.map((product) => (
                    <div className="col d-flex justify-content-center" key={product.id}>
                      <ProductCard
                        product={product}
                        onSelectProduct={setSelectedProduct}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center mt-5 text-muted w-100">
                  <i className="bi bi-search display-4"></i>
                  <p className="fs-5 mt-2">No products found based on your filters.</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
