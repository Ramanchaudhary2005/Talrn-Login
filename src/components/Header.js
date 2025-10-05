import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="header-logo">
          <span className="logo-text">Talrn</span>
        </div>

        {/* Navigation Links */}
        <nav className="header-nav">
          <a href="#why" className="nav-link">Why</a>
          <a href="#industries" className="nav-link">
            Industries
            <svg className="chevron-icon" width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#find-ios" className="nav-link">Find iOS Dev</a>
          <a href="#apply-vendor" className="nav-link">Apply as Vendor</a>
        </nav>

        {/* Action Elements */}
        <div className="header-actions">
          <button className="hire-button">Hire iOS Dev</button>
          <Link to="/login" className="login-link">Login</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;