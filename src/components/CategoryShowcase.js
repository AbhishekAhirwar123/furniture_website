// src/components/CategoryShowcase.js
import React from 'react';
import chairCategory from '../assets/chair-category.jpg'; // New image
import sofaCategory from '../assets/sofa-category.jpg';   // New image
import lightingCategory from '../assets/lighting-category.jpg'; // New image
import { BsArrowRight } from 'react-icons/bs';

function CategoryShowcase() {
  return (
    <section className="category-showcase">
      <div className="category-item main-chair">
        <div className="category-info">
          <h3>1900+ Items</h3>
          <h2>Chairs</h2>
          <ul>
            <li>Gaming Chair</li>
            <li>Lounge Chair</li>
            <li>Recliner Chair</li>
            <li>Dining Chair</li>
            <li>Office Chair</li>
            <li>Armchair</li>
            <li>Bar Stool</li>
            <li>Club Chair</li>
          </ul>
          <a href="/products?category=chairs" className="category-view-all">View All <BsArrowRight /></a>
        </div>
        <img src={chairCategory} alt="Chairs" />
      </div>

      <div className="category-item small-sofa">
        <div className="category-info">
          <h3>760+ Items</h3>
          <h2>Sofa</h2>
          <ul>
            <li>Reception Sofa</li>
            <li>Sectional Sofa</li>
            <li>Armless Sofa</li>
            <li>Curved Sofa</li>
          </ul>
          <a href="/products?category=sofa" className="category-view-all">View All <BsArrowRight /></a>
        </div>
        <img src={sofaCategory} alt="Sofas" />
      </div>

      <div className="category-item small-lighting">
        <div className="category-info">
          <h3>450+ Items</h3>
          <h2>Lighting</h2>
          <ul>
            <li>Table Lights</li>
            <li>Floor Lights</li>
            <li>Pendant Lights</li>
            <li>Wall Lights</li>
          </ul>
          <a href="/products?category=lighting" className="category-view-all">View All <BsArrowRight /></a>
        </div>
        <img src={lightingCategory} alt="Lighting" />
      </div>
    </section>
  );
}

export default CategoryShowcase;