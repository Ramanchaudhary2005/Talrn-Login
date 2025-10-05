import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';
import './JoinPage.css';

const API_BASE = process.env.REACT_APP_API_URL || 'https://talrn-login-backend.onrender.com';

const JoinPage = () => {
  const [accountType, setAccountType] = useState('individual');
  const [step, setStep] = useState('form'); // 'form' | 'otp'
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    workEmail: '',
    phoneNumber: '',
    city: '',
    jobTitle: '',
    organization: '',
    website: '',
    corporateRegistrationNumber: '',
    referralCode: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleAccountTypeChange = (type) => {
    setAccountType(type);
    // Clear errors when switching account types
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Common required fields
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData.workEmail.trim()) {
      newErrors.workEmail = 'Work email is required';
    } else if (!validateEmail(formData.workEmail)) {
      newErrors.workEmail = 'Please enter a valid email address';
    }
    
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }
    
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    // Organisation-specific fields
    if (accountType === 'organisation') {
      if (!formData.jobTitle.trim()) {
        newErrors.jobTitle = 'Job title is required';
      }
      
      if (!formData.organization.trim()) {
        newErrors.organization = 'Organization is required';
      }
      
      if (!formData.website.trim()) {
        newErrors.website = 'Website is required';
      }
      
      if (!formData.corporateRegistrationNumber.trim()) {
        newErrors.corporateRegistrationNumber = 'Corporate Registration Number is required';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsLoading(true);
      try {
        const name = `${formData.firstName} ${formData.lastName}`.trim();
        await axios.post(`${API_BASE}/api/auth/signup/request-otp`, {
          email: formData.workEmail,
          name,
          password: formData.password
        });
        toast.success('OTP sent to your email');
        setStep('otp');
      } catch (error) {
        const msg = error?.response?.data?.error || 'Failed to send OTP';
        toast.error(msg);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otpCode || otpCode.length !== 6) {
      toast.error('Enter the 6-digit OTP');
      return;
    }
    setIsLoading(true);
    try {
      await axios.post(`${API_BASE}/api/auth/signup/verify-otp`, {
        email: formData.workEmail,
        code: otpCode
      });
      toast.success('Email verified');
      navigate('/success');
    } catch (error) {
      const msg = error?.response?.data?.error || 'OTP verification failed';
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="join-page">
      <div className="join-container">
        <div className="join-header">
          <h1 className="join-title">Create your Talrn Account</h1>
          <p className="join-description">
            Talrn is an exclusive network of the world's top talent. We provide access to top companies and resources that can help accelerate your growth.
          </p>
        </div>

        <div className="account-type-selection">
          <div className="account-type-options">
            <label className={`account-type-option ${accountType === 'organisation' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="accountType"
                value="organisation"
                checked={accountType === 'organisation'}
                onChange={() => handleAccountTypeChange('organisation')}
                className="account-type-radio"
              />
              <span className="account-type-label">Organisation</span>
            </label>
            
            <label className={`account-type-option ${accountType === 'individual' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="accountType"
                value="individual"
                checked={accountType === 'individual'}
                onChange={() => handleAccountTypeChange('individual')}
                className="account-type-radio"
              />
              <span className="account-type-label">Individual</span>
            </label>
          </div>
        </div>

        {step === 'form' && (
        <form onSubmit={handleSubmit} className="join-form">
          <div className="form-row">
            <div className="form-column">
              <div className="form-group">
                <label className="form-label">
                  First Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`form-input ${errors.firstName ? 'error' : ''}`}
                  placeholder="Enter your first name"
                />
                {errors.firstName && (
                  <span className="error-message">{errors.firstName}</span>
                )}
              </div>

              {accountType === 'organisation' && (
                <div className="form-group">
                  <label className="form-label">
                    Job title <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleInputChange}
                    className={`form-input ${errors.jobTitle ? 'error' : ''}`}
                    placeholder="Enter your job title"
                  />
                  {errors.jobTitle && (
                    <span className="error-message">{errors.jobTitle}</span>
                  )}
                </div>
              )}

              <div className="form-group">
                <label className="form-label">
                  Work email <span className="required">*</span>
                </label>
                <div className="email-input-container">
                  <input
                    type="email"
                    name="workEmail"
                    value={formData.workEmail}
                    onChange={handleInputChange}
                    className={`form-input ${errors.workEmail ? 'error' : ''}`}
                    placeholder="Enter your work email"
                  />
                  {accountType === 'organisation' && (
                    <span className="email-suffix">@website.com</span>
                  )}
                </div>
                {errors.workEmail && (
                  <span className="error-message">{errors.workEmail}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  Password <span className="required">*</span>
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  placeholder="Create a password"
                />
                {errors.password && (
                  <span className="error-message">{errors.password}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  Confirm Password <span className="required">*</span>
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                  placeholder="Confirm your password"
                />
                {errors.confirmPassword && (
                  <span className="error-message">{errors.confirmPassword}</span>
                )}
              </div>

              {accountType === 'organisation' && (
                <div className="form-group">
                  <label className="form-label">
                    Website <span className="required">*</span>
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    className={`form-input ${errors.website ? 'error' : ''}`}
                    placeholder="Enter your website URL"
                  />
                  {errors.website && (
                    <span className="error-message">{errors.website}</span>
                  )}
                </div>
              )}

              <div className="form-group">
                <label className="form-label">
                  Phone number <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  className={`form-input ${errors.phoneNumber ? 'error' : ''}`}
                  placeholder="Enter your phone number"
                />
                {errors.phoneNumber && (
                  <span className="error-message">{errors.phoneNumber}</span>
                )}
              </div>

              {accountType === 'organisation' && (
                <div className="form-group">
                  <label className="form-label">
                    Corporate Registration Number <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="corporateRegistrationNumber"
                    value={formData.corporateRegistrationNumber}
                    onChange={handleInputChange}
                    className={`form-input ${errors.corporateRegistrationNumber ? 'error' : ''}`}
                    placeholder="Enter corporate registration number"
                  />
                  {errors.corporateRegistrationNumber && (
                    <span className="error-message">{errors.corporateRegistrationNumber}</span>
                  )}
                </div>
              )}
            </div>

            <div className="form-column">
              <div className="form-group">
                <label className="form-label">
                  Last Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`form-input ${errors.lastName ? 'error' : ''}`}
                  placeholder="Enter your last name"
                />
                {errors.lastName && (
                  <span className="error-message">{errors.lastName}</span>
                )}
              </div>

              {accountType === 'organisation' && (
                <div className="form-group">
                  <label className="form-label">
                    Organization <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleInputChange}
                    className={`form-input ${errors.organization ? 'error' : ''}`}
                    placeholder="Enter organization name"
                  />
                  {errors.organization && (
                    <span className="error-message">{errors.organization}</span>
                  )}
                </div>
              )}

              <div className="form-group">
                <label className="form-label">
                  City <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className={`form-input ${errors.city ? 'error' : ''}`}
                  placeholder="Enter your city"
                />
                {errors.city && (
                  <span className="error-message">{errors.city}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  Referral code
                </label>
                <input
                  type="text"
                  name="referralCode"
                  value={formData.referralCode}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Enter referral code (optional)"
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="register-button"
              disabled={isLoading}
            >
              {isLoading ? 'Sending OTP...' : 'Register'}
            </button>
          </div>
        </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleVerifyOtp} className="join-form">
            <div className="form-row">
              <div className="form-column">
                <div className="form-group">
                  <label className="form-label">Enter 6-digit OTP</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength="6"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                    className="form-input"
                    placeholder="XXXXXX"
                  />
                </div>
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="register-button" disabled={isLoading}>
                {isLoading ? 'Verifying...' : 'Verify OTP'}
              </button>
            </div>
            <div className="login-link">
              <p>
                Didn’t receive the code?{' '}
                <button
                  type="button"
                  className="link"
                  onClick={async () => {
                    try {
                      setIsLoading(true);
                      const name = `${formData.firstName} ${formData.lastName}`.trim();
                      await axios.post(`${API_BASE}/api/auth/signup/request-otp`, {
                        email: formData.workEmail,
                        name,
                        password: formData.password
                      });
                      toast.success('OTP resent');
                    } catch (error) {
                      const msg = error?.response?.data?.error || 'Failed to resend OTP';
                      toast.error(msg);
                    } finally {
                      setIsLoading(false);
                    }
                  }}
                >
                  Resend
                </button>
              </p>
            </div>
          </form>
        )}

        <div className="login-link">
          <p>
            Already have an account?{' '}
            <Link to="/login" className="link">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default JoinPage;