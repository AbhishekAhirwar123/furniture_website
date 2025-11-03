// src/pages/Products.js
import React from 'react';
import ProductGallery from '../components/ProductGallery';

function Products() {
  return (
    <div className="page-container">
      <h1 className="page-title">Our Collection</h1>
      {/* We can re-use the component! */}
      <ProductGallery />
    </div>
  );
}

export default Products;