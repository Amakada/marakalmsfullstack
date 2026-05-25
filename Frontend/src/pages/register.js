import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import './register.css';
import api from '../api';
import { FiUserPlus } from 'react-icons/fi';

// Note: Outlet and Link from 'react-router-dom' are typically used within a React Router setup.


const Register = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'
  const [role, setRole] = useState('student');

  const navigate = useNavigate();

  // Effect to trigger animations when the component mounts
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    switch (name) {
      case 'firstName':
        setFirstName(value);
        break;
      case 'lastName':
        setLastName(value);
        break;
      case 'email':
        setEmail(value);
        break;
      case 'password':
        setPassword(value);
        break;
      case 'confirmPassword':
        setConfirmPassword(value);
        break;
      case 'role':
        setRole(value);
        break;
      
      default:
        break;
    }
  };

  // Handle form submission
  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    setMessageType('');

    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
      setMessageType('error');
      return;
    }

    try {
      const res = await api.post('/auth/register', {
        name: firstName + ' ' + lastName,
        email,
        password,
        role // send selected role
      });
      console.log("the response is: ",res);
      setMessage(res.data.message || 'Registration successful!');
      setMessageType('success');
      setFirstName('');
      setLastName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Registration failed');
      setMessageType('error');
    }
  };

  return (
    <div className="register-page-container">
      <div className="register-card">
        <FiUserPlus size={56} color="#4f46e5" style={{ marginBottom: '1rem' }} />
        <h1 className={`register-heading ${isVisible ? 'animate-slide-in-down' : 'opacity-0'}`}>
          Register
        </h1>
        <p className={`register-subheading ${isVisible ? 'animate-fade-in animation-delay-200' : 'opacity-0'}`}>
          Create your account to get started.
        </p>

        <form onSubmit={handleRegister} className="register-form">
          <div className="form-group">
            <label htmlFor="firstName" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-300' : 'opacity-0'}`}>
              First Name:
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={firstName}
              onChange={handleChange}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-400' : 'opacity-0'}`}
              placeholder="John"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastName" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-500' : 'opacity-0'}`}>
              Last Name:
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={lastName}
              onChange={handleChange}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-600' : 'opacity-0'}`}
              placeholder="Doe"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-700' : 'opacity-0'}`}>
              Email Address:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={handleChange}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-800' : 'opacity-0'}`}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-900' : 'opacity-0'}`}>
              Create New Password:
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={handleChange}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-1000' : 'opacity-0'}`}
              placeholder="••••••••"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-1100' : 'opacity-0'}`}>
              Confirm New Password:
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={confirmPassword}
              onChange={handleChange}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-1200' : 'opacity-0'}`}
              placeholder="••••••••"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="role" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-1300' : 'opacity-0'}`}>
              Role:
            </label>
            <select
              id="role"
              name="role"
              value={role}
              onChange={handleChange}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-1400' : 'opacity-0'}`}
            >
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
            </select>
          </div>

          {message && (
            <div className={`form-message ${messageType === 'success' ? 'success' : 'error'} ${isVisible ? 'animate-fade-in animation-delay-1300' : 'opacity-0'}`}>
              {message}
            </div>
          )}

          <button
            type="submit"
            className={`submit-button ${isVisible ? 'animate-bounce-in animation-delay-1400' : 'opacity-0'}`}
          >
            Register
          </button>
        </form>

        <p className={`login-text ${isVisible ? 'animate-fade-in animation-delay-1500' : 'opacity-0'}`}>
          Already have an account? Please{' '}
          {/* Link is kept as per original, assuming react-router-dom is present in the broader app */}
          <a href="/login" className="login-link">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;