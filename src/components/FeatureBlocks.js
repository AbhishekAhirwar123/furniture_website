// src/components/FeatureBlocks.js
import React from 'react';
import { FiTruck, FiCreditCard, FiHeadphones } from 'react-icons/fi';

function FeatureBlocks() {
  return (
    <section className="feature-blocks">
      <div className="feature-block-item">
        <FiTruck className="feature-icon" />
        <h3>Free Shipping</h3>
        <p>Free shipping for order above $190</p>
      </div>
      <div className="feature-block-item">
        <FiCreditCard className="feature-icon" />
        <h3>Flexible Payment</h3>
        <p>Multiple secure payment options</p>
      </div>
      <div className="feature-block-item">
        <FiHeadphones className="feature-icon" />
        <h3>24x7 Support</h3>
        <p>We support online all days</p>
      </div>
    </section>
  );
}

export default FeatureBlocks;