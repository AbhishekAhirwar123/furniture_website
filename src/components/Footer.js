// src/components/Footer.js
import React from 'react';

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-container">
        <p>&copy; {new Date().getFullYear()} Shreeji Furniture. All rights reserved.</p>
        <p>123 Furniture St, Sample City, ST 12345</p>
      </div>
    </footer>
  );
}

export default Footer;