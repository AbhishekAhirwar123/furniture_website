// src/components/ProductGallery.js
import React from 'react';

// Import your realistic product photos
import Prod1 from '../assets/product1.jpg';
import Prod2 from '../assets/product2.jpg';
import Prod3 from '../assets/product3.jpg';
import Prod4 from '../assets/product4.jpg';

const products = [
  { img: Prod1, name: 'Classic Wooden Chair' },
  { img: Prod2, name: 'Oak Dining Table' },
  { img: Prod3, name: 'Modern Teak Sofa' },
  { img: Prod4, name: 'Bookshelf' },
];

function ProductGallery() {
  return (
    <section id="products" className="product-gallery">
      <div className="gallery-container">
        <h2>Our Products</h2>
        <div className="product-grid">
          {products.map((product, index) => (
            <div className="product-card" key={index}>
              <img src={product.img} alt={product.name} />
              <h3>{product.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductGallery;