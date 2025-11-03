// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiHeart, FiShoppingCart, FiUser } from 'react-icons/fi'; // Import icons

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-top-bar">
        <div className="navbar-logo-name">
          Shreeji Furniture
          {/* <link rel="stylesheet" href="https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.justdial.com%2FPune%2FShreeji-Restaurant-Hinjewadi%2F020PXX20-XX20-181218190111-S7W7_BZDET&psig=AOvVaw3rKS9orn_iio-qfqzt48lW&ust=1762281029576000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCNCM6crO1pADFQAAAAAdAAAAABAE" /> */}
        </div>
        <ul className="nav-menu-top">
          <li className="nav-item-top"><Link to="/" className="nav-link-top">Home</Link></li>
          <li className="nav-item-top"><Link to="/products" className="nav-link-top">Shop</Link></li>
          <li className="nav-item-top"><Link to="/categories" className="nav-link-top">Categories</Link></li> {/* Placeholder for categories */}
          <li className="nav-item-top"><Link to="/about" className="nav-link-top">About Us</Link></li>
          <li className="nav-item-top"><Link to="/contact" className="nav-link-top">Contact Us</Link></li>
          <li className="nav-item-top"><Link to="/blog" className="nav-link-top">Blog</Link></li> {/* Placeholder */}
        </ul>
        <div className="navbar-icons">
          <FiSearch className="nav-icon" />
          <FiHeart className="nav-icon" />
          <FiShoppingCart className="nav-icon" />
          <FiUser className="nav-icon" />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;