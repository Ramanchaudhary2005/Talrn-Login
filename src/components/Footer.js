import React from 'react';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Upper Section - Navigation and Social */}
        <div className="footer-upper">
          <div className="footer-column">
            <h3 className="footer-title">Information</h3>
            <ul className="footer-links">
              <li><a href="#about" className="footer-link">About Us</a></li>
              <li><a href="#story" className="footer-link">Our Story</a></li>
              <li><a href="#press" className="footer-link">Press</a></li>
              <li><a href="#careers" className="footer-link">Careers</a></li>
              <li><a href="#blog" className="footer-link">Blog</a></li>
              <li><a href="#contact" className="footer-link">Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-title">Talrn</h3>
            <ul className="footer-links">
              <li><a href="#ios-profiles" className="footer-link">View iOS Profiles</a></li>
              <li><a href="#discover" className="footer-link">Discover</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-title">Vendor</h3>
            <ul className="footer-links">
              <li><a href="#apply-vendor" className="footer-link">Apply As Vendor</a></li>
              <li><a href="#vendor-login" className="footer-link">Vendor Login</a></li>
              <li><a href="#get-verified" className="footer-link">Get Verified</a></li>
              <li><a href="#remote-jobs" className="footer-link">Remote Jobs</a></li>
              <li><a href="#resources" className="footer-link">Resources</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-title">Social</h3>
            <div className="social-icons">
              <a href="#linkedin" className="social-icon" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <rect x="2" y="6" width="3" height="8" rx="1"/>
                  <rect x="7" y="6" width="3" height="8" rx="1"/>
                  <rect x="12" y="6" width="3" height="8" rx="1"/>
                  <rect x="17" y="6" width="3" height="8" rx="1"/>
                </svg>
              </a>
              <a href="#twitter" className="social-icon" aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#facebook" className="social-icon" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M18 0H2C0.9 0 0 0.9 0 2v16c0 1.1 0.9 2 2 2h16c1.1 0 2-0.9 2-2V2c0-1.1-0.9-2-2-2zm-1 9h-3V7c0-0.55 0.45-1 1-1s1 0.45 1 1v2h3c0.55 0 1 0.45 1 1s-0.45 1-1 1h-3v6c0 0.55-0.45 1-1 1s-1-0.45-1-1v-6H9c-0.55 0-1-0.45-1-1s0.45-1 1-1h3V7c0-1.1 0.9-2 2-2s2 0.9 2 2v2z"/>
                </svg>
              </a>
              <a href="#instagram" className="social-icon" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div className="footer-separator"></div>

        {/* Lower Section - Copyright and Legal */}
        <div className="footer-lower">
          <div className="footer-copyright">
            <span>© 2022 - 2025 Talrn - Labor Omnia Vincit</span>
            <span className="lightning-icon">⚡</span>
            <span>by <span className="cg-advantage">CG Advantage</span></span>
          </div>
          <div className="footer-legal">
            <a href="#terms" className="legal-link">Terms of Use</a>
            <a href="#privacy" className="legal-link">Privacy Policy</a>
          </div>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fab-container">
        <button className="fab chat-fab" aria-label="Chat">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zM7 8H5v2h2V8zm2 0h2v2H9V8zm6 0h-2v2h2V8z"/>
          </svg>
        </button>
        <button className="fab scroll-fab" onClick={scrollToTop} aria-label="Scroll to top">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 3L3 10h4v7h6v-7h4L10 3z"/>
          </svg>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
