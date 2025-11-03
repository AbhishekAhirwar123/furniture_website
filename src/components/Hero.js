// src/components/Hero.js
import React from 'react';
import heroMainImage from '../assets/hero-main.jpg'; // New main hero image
import livingRoomImage from '../assets/living-room.jpg'; // New image for the card
import bedRoomImage from '../assets/bed-room.jpg'; // New image for the card
import { BsArrowRight } from 'react-icons/bs'; // For the arrow icon

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-main-content">
        <p className="hero-tagline">The Best Online Furniture Store</p>
        <h1>Explore Our Modern Furniture Collection</h1>
        <p className="hero-description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <div className="hero-buttons">
          <a href="/products" className="hero-button primary">Shop Now <BsArrowRight /></a>
          <a href="/products" className="hero-button secondary">View All Products</a>
        </div>
        <div className="hero-ratings">
          <div className="ratings-avatars">
            {/* Add placeholder avatar images here in assets if desired */}
            <div className="avatar"></div>
            <div className="avatar"></div>
            <div className="avatar"></div>
            <div className="avatar"></div>
          </div>
          <div className="ratings-info">
            <strong>4.9 Ratings</strong> <br />
            <span>by 150K+ customers</span>
          </div>
        </div>
      </div>
      <div className="hero-image-gallery">
        <div className="main-hero-image-container">
          <img src={heroMainImage} alt="Modern Living Room" className="main-hero-image" />
        </div>
        <div className="hero-card living-room-card">
          <img src={livingRoomImage} alt="Living Room Furniture" />
          <div className="card-overlay">
            <h3>Living Room</h3>
            <span>2,500+ Items</span>
            <BsArrowRight className="card-arrow" />
          </div>
        </div>
        <div className="hero-card bed-room-card">
          <img src={bedRoomImage} alt="Bed Room Furniture" />
          <div className="card-overlay">
            <h3>Bed Room</h3>
            <span>1,500+ Items</span>
            <BsArrowRight className="card-arrow" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;