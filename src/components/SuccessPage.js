import React from 'react';
import { Link } from 'react-router-dom';
import './SuccessPage.css';

const SuccessPage = () => {
  return (
    <div className="success-page">
      <div className="success-container">
        <div className="success-content">
          <div className="success-icon">
            <div className="checkmark">
              <div className="checkmark-circle">
                <div className="checkmark-stem"></div>
                <div className="checkmark-kick"></div>
              </div>
            </div>
          </div>
          
          <h1>Welcome to Talrn!</h1>
          <p className="success-message">
            Your account has been successfully created. You can now start connecting 
            with top talent and building amazing teams.
          </p>
          
          <div className="success-features">
            <div className="feature-item">
              <div className="feature-icon">🎯</div>
              <div className="feature-text">
                <h3>Find Perfect Matches</h3>
                <p>Our AI matches you with the best candidates</p>
              </div>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">⚡</div>
              <div className="feature-text">
                <h3>Quick Hiring</h3>
                <p>Hire top talent in days, not weeks</p>
              </div>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">🛡️</div>
              <div className="feature-text">
                <h3>Quality Assured</h3>
                <p>All professionals are pre-vetted</p>
              </div>
            </div>
          </div>
          
          <div className="success-actions">
            <Link to="/" className="btn btn-primary btn-large">
              Get Started
            </Link>
            <Link to="/profile" className="btn btn-secondary btn-large">
              Complete Profile
            </Link>
          </div>
          
          <div className="success-footer">
            <p>
              Need help? <Link to="/support" className="link">Contact our support team</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;
