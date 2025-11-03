// src/pages/Contact.js
import React from 'react';

function Contact() {
  return (
    <div className="page-container contact-us">
      <h1 className="page-title">Get In Touch</h1>
      <p>We'd love to hear from you. Visit our showroom or send us a message.</p>
      <div className="contact-details">
        <p><strong>Phone:</strong> +91 12345 67890</p>
        <p><strong>Email:</strong> info@shreejifurniture.com</p>
        <p>
          <strong>Address:</strong> 123 Furniture St, Sample City, ST 12345
        </p>
      </div>
    </div>
  );
}

export default Contact;