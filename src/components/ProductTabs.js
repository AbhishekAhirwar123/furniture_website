// src/components/ProductTabs.js
import React, { useState } from 'react';
import ProductCard from './ProductCard'; // We will create this next

// Mock data for different tabs
const productData = {
  'All Products': [
    { id: 1, name: 'Comfort Lounge Chair', price: 320, discount: 50, image: 'product1.jpg' },
    { id: 2, name: 'Woven Rattan Sofa', price: 450, discount: 10, image: 'product2.jpg' },
    { id: 3, name: 'Modern Wood Nightstand', price: 180, discount: 10, image: 'product3.jpg' },
    { id: 4, name: 'Luxury Dining Chair', price: 299, discount: 0, image: 'product4.jpg' },
    { id: 5, name: 'Executive Desk Chair', price: 650, discount: 25, image: 'product5.jpg' },
    { id: 6, name: 'Round Coffee Table', price: 210, discount: 0, image: 'product6.jpg' },
  ],
  'Latest Products': [
    { id: 7, name: 'Woven Rattan Sofa', price: 450, discount: 10, image: 'product2.jpg' },
    { id: 8, name: 'Luxury Dining Chair', price: 299, discount: 0, image: 'product4.jpg' },
    { id: 9, name: 'Modern Wood Nightstand', price: 180, discount: 10, image: 'product3.jpg' },
  ],
  'Best Sellers': [
    { id: 10, name: 'Comfort Lounge Chair', price: 320, discount: 50, image: 'product1.jpg' },
    { id: 11, name: 'Executive Desk Chair', price: 650, discount: 25, image: 'product5.jpg' },
  ],
  'Featured Products': [
    { id: 12, name: 'Modern Wood Nightstand', price: 180, discount: 10, image: 'product3.jpg' },
    { id: 13, name: 'Round Coffee Table', price: 210, discount: 0, image: 'product6.jpg' },
  ]
};

const tabNames = ['All Products', 'Latest Products', 'Best Sellers', 'Featured Products'];

function ProductTabs() {
  const [activeTab, setActiveTab] = useState('All Products');

  const productsToShow = productData[activeTab];

  return (
    <div className="product-tabs-container">
      <div className="product-tabs-header">
        {tabNames.map(tab => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {productsToShow.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductTabs;