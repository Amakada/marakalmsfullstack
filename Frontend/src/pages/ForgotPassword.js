import React, { useState, useEffect } from 'react';
import './login.css';
import { forgotPassword } from '../api';
import { FiMail } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [showResetLink, setShowResetLink] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await forgotPassword(email);
      setMessage(res.data.message);
      setShowResetLink(true);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error sending reset link.');
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-card">
        <FiMail size={56} color="#4f46e5" style={{ marginBottom: '1rem' }} />
        <h1 className={`login-heading ${isVisible ? 'animate-slide-in-down' : 'opacity-0'}`}>Forgot Password</h1>
        <p className={`login-subheading ${isVisible ? 'animate-fade-in animation-delay-200' : 'opacity-0'}`}>Enter your email to receive a password reset link.</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-300' : 'opacity-0'}`}>Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-400' : 'opacity-0'}`}
              required
              placeholder="you@example.com"
            />
          </div>
          <button type="submit" className={`submit-button ${isVisible ? 'animate-bounce-in animation-delay-700' : 'opacity-0'}`}>Reset Password</button>
          {message && <p className="info-message" style={{marginTop: '1rem'}}>{message}</p>}
          {showResetLink && (
            <Link
              to={`/reset-password?email=${encodeURIComponent(email)}`}
              className="submit-button"
              style={{ display: 'block', marginTop: '1rem', textAlign: 'center', textDecoration: 'none' }}
            >
              Go to Reset Password
            </Link>
          )}
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword; 