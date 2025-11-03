// src/components/ProductCard.js
import React from 'react';
// Import your product images here (you'll need to create these files in src/assets)
import product1 from '../assets/product1.jpg';
import product2 from '../assets/product2.jpg';
import product3 from '../assets/product3.jpg';
import product4 from '../assets/product4.jpg';
import product5 from '../assets/product5.jpg';
import product6 from '../assets/product6.jpg';

import { FiHeart, FiEye, FiShoppingCart } from 'react-icons/fi';

const imageMap = {
  'product1.jpg': product1,
  'product2.jpg': product2,
  'product3.jpg': product3,
  'product4.jpg': product4,
  'product5.jpg': product5,
  'product6.jpg': product6,
};

function ProductCard({ product }) {
  const finalPrice = product.price - (product.price * product.discount / 100);

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={imageMap[product.image]} alt={product.name} />
        
        {product.discount > 0 && (
          <div className="discount-badge">
            {product.discount}% OFF
          </div>
        )}

        <div className="product-actions">
          <button className="action-button"><FiHeart /></button>
          <button className="action-button"><FiEye /></button>
          <button className="action-button primary-action"><FiShoppingCart /></button>
        </div>
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
        <div className="product-pricing">
            <span className="current-price">${finalPrice.toFixed(2)}</span>
            {product.discount > 0 && (
                <span className="old-price">${product.price.toFixed(2)}</span>
            )}
        </div>
        
        {/* Placeholder for the timer/countdown shown on the design image */}
        {product.discount > 0 && (
            <div className="countdown-timer">
                <span>Sale ends in:</span>
                <div className="timer-numbers">
                    <span className="time-block">05 <span>H</span></span>
                    <span className="time-block">12 <span>M</span></span>
                    <span className="time-block">30 <span>S</span></span>
                </div>
            </div>
        )}

      </div>
    </div>
  );
}

export default ProductCard;