import React, { useState, useEffect } from 'react';
import './login.css';
import { useLocation, useNavigate } from 'react-router-dom';
import { resetPassword } from '../api';
import { FiKey } from 'react-icons/fi';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search);
  const email = query.get('email') || '';
  const token = query.get('token') || '';

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (password !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }
    try {
      const res = await resetPassword(email, token, password);
      setMessage(res.data.message);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error resetting password.');
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-card">
        <FiKey size={56} color="#4f46e5" style={{ marginBottom: '1rem' }} />
        <h1 className={`login-heading ${isVisible ? 'animate-slide-in-down' : 'opacity-0'}`}>Reset Password</h1>
        <p className={`login-subheading ${isVisible ? 'animate-fade-in animation-delay-200' : 'opacity-0'}`}>Enter your new password below.</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="password" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-300' : 'opacity-0'}`}>New Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-400' : 'opacity-0'}`}
              required
              placeholder="Enter new password"
            />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-500' : 'opacity-0'}`}>Confirm New Password</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-600' : 'opacity-0'}`}
              required
              placeholder="Confirm new password"
            />
          </div>
          <button type="submit" className={`submit-button ${isVisible ? 'animate-bounce-in animation-delay-700' : 'opacity-0'}`}>Submit</button>
          {message && <p className="info-message" style={{marginTop: '1rem'}}>{message}</p>}
        </form>
      </div>
    </div>
  );
};

export default ResetPassword; 