// src/pages/Home.js
import React from 'react';
import Hero from '../components/Hero';
import FeatureBlocks from '../components/FeatureBlocks';
import CategoryShowcase from '../components/CategoryShowcase';
// import ProductGallery from '../components/ProductGallery'; // Keep this for now, we'll refine later
import ProductTabs from '../components/ProductTabs'; // <-- NEW IMPORT

function Home() {
  return (
    <>
      <Hero />
      <FeatureBlocks />

      {/* --- New Attractive Text Area --- */}
      <section className="category-intro-section">
        <h2 className="section-title">Discover Our Premium Collections</h2>
        <p className="intro-paragraph">
          From ergonomic office chairs to luxurious sectional sofas, find the perfect piece to elevate every room in your home. Quality craftsmanship guaranteed.
        </p>
      </section>
      {/* --- End New Attractive Text Area --- */}

      <CategoryShowcase />
      
      <section className="our-products-collections">
        <h2 className="section-title">Our Products Collections</h2>
        {/* Replace the old gallery with the new tabs component */}
        <ProductTabs /> 
      </section>
    </>
  );
}

export default Home;