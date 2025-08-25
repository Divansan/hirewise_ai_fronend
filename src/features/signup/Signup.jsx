import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Validate passwords match
      if (formData.password !== formData.confirmPassword) {
        throw new Error("Passwords don't match");
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Signup data:', formData);
      
      // After successful signup, redirect to login page
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-background">
        <div className="background-overlay"></div>
      </div>

      <div className="signup-content">
        <div className="signup-card">
          <div className="logo-container">
            <svg className="logo-icon" viewBox="0 0 24 24">
              {/* Fire icon for FireWise AI */}
              <path fill="currentColor" d="M12 23c1.1 0 1.9-.9 1.9-1.9c0-.5-.2-1-.6-1.4c-.9-.9-2.7-2-3.4-2.5c-.4-.3-.8-.6-1.1-1c-.7-.7-1-1.6-1-2.6c0-1.9 1.3-3.6 3.1-4.2c-.1-.3-.2-.6-.2-.9c0-1.1.9-2 2-2s2 .9 2 2c0 .3-.1.6-.2.9c1.8.6 3.1 2.3 3.1 4.2c0 .9-.3 1.8-1 2.6c-.3.4-.7.7-1.1 1c-.7.5-2.5 1.6-3.4 2.5c-.4.4-.6.9-.6 1.4c0 1 .9 1.9 1.9 1.9zm1.2-15.8c0-.7-.5-1.2-1.2-1.2s-1.2.5-1.2 1.2s.5 1.2 1.2 1.2s1.2-.5 1.2-1.2z"/>
            </svg>
            <h1 className="logo-text">FireWise AI</h1>
          </div>

          <h2 className="signup-title">Create your account</h2>
          <p className="signup-subtitle">Start your journey with us</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="signup-form">
            <div className="input-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
              <svg className="input-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M12 4a4 4 0 014 4a4 4 0 01-4 4a4 4 0 01-4-4a4 4 0 014-4m0 10c4.42 0 8 1.79 8 4v2H4v-2c0-2.21 3.58-4 8-4z"/>
              </svg>
            </div>

            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
              <svg className="input-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5l-8-5h16zm0 12H4V8l8 5l8-5v10z"/>
              </svg>
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                minLength="8"
              />
              <svg className="input-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M12 17c1.1 0 2-.9 2-2s-.9-2-2-2s-2 .9-2 2s.9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM8.9 6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2H8.9V6z"/>
              </svg>
            </div>

            <div className="input-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                required
                minLength="8"
              />
              <svg className="input-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
              </svg>
            </div>

            <div className="terms-agreement">
              <input type="checkbox" id="terms" required />
              <label htmlFor="terms">
                I agree to the <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link>
              </label>
            </div>

            <button type="submit" className="signup-button" disabled={isLoading}>
              {isLoading ? (
                <div className="spinner"></div>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="login-link">
            Already have an account? <Link to="/login">Log in</Link>
          </div>
        </div>

        <div className="signup-footer">
          <p>© 2025 FireWise AI. All rights reserved.</p>
          <div className="footer-links">
            <Link to="/terms">Terms</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;