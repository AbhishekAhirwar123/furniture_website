// src/components/WhyChooseUs.js
import React from 'react';
// You can download icons (e.g., from flaticon) and put them in 'assets'
// For now, we will use text placeholders (or emojis)

function WhyChooseUs() {
  return (
    <section className="why-choose-us">
      <h2>Why Choose Shreeji</h2>
      <div className="features-grid">
        <div className="feature-item">
          <span className="feature-icon">🌳</span>
          <h3>Premium Wood</h3>
          <p>Only the finest, sustainably-sourced timber.</p>
        </div>
        <div className="feature-item">
          <span className="feature-icon">👐</span>
          <h3>Handcrafted</h3>
          <p>Artisan quality in every cut, joint, and finish.</p>
        </div>
        <div className="feature-item">
          <span className="feature-icon">✨</span>
          <h3>Durable Design</h3>
          <p>Furniture built to last for generations.</p>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;