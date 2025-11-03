import React from 'react';
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>MebelStore</h3>
            <p>Eng yaxshi mebellar faqat bizda</p>
          </div>
          
          <div className="footer-section">
            <h4>Aloqa</h4>
            <p>+998 90 123 45 67</p>
            <p>info@mebelstore.uz</p>
          </div>
          
          <div className="footer-section">
            <h4>Manzil</h4>
            <p>Toshkent shahar, Yunusobod tumani</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 MebelStore. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;