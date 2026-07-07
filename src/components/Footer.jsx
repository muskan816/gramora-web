import React from 'react';
import { Link } from 'react-router-dom';
import { BrandMark } from './Icons.jsx';

export const Footer = React.memo(function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <BrandMark light />
              Gramora
            </div>
            <p className="footer-tag">
              Wholesale-grade fruits, vegetables, grains, dry fruits and dairy, delivered on your schedule.
            </p>
          </div>
          <div className="footer-col">
            <h4>Site</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Reach us</h4>
            <ul>
              <li><span>hello@gramora.app</span></li>
              <li><span>Dehradun, Uttarakhand</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} Gramora. All rights reserved.</span>
          <span>Information only — ordering opens in the app.</span>
        </div>
      </div>
    </footer>
  );
});
