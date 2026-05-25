import React, { useEffect, useState } from 'react';

import './login.css';
import api from '../api';
import { useAuth } from './routeGuard';
import { useNavigate } from 'react-router-dom';
import { FiLogIn } from 'react-icons/fi';
import axios from 'axios';


// Note: Outlet and Link from 'react-router-dom' are typically used within a React Router setup.
// For this standalone component in the Canvas, Link will render as an anchor tag,
// but full routing functionality is not simulated here.

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [role, setRole] = useState('student');
  const { login: loginContext } = useAuth();
  const navigate = useNavigate();

  // Effect to trigger animations when the component mounts
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'email') {
      setEmail(value);
    } else if (name === 'password') {
      setPassword(value);
    }
  };

  // Replace fetch with axios in login handler
  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    try {
      const res = await api.post('/auth/login', {
        email,
        password,
        role // send selected role
      });
      console.log("login response is", res.data.token)
      localStorage.setItem('token', res.data.token);
      // Fetch user profile
      const profileRes = await api.get('/users/me', {
        headers: { Authorization: `Bearer ${res.data.token}` },
      });
      loginContext(profileRes.data, res.data.token);
      setSuccess('Login successful! Redirecting...');
      // Use the role from the login form for navigation
      if (role === 'admin') {
        navigate('/AdminDashboard');
      } else if (role === 'instructor') {
        navigate('/instructorDashboard');
      } else {
        navigate('/studentDashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-card">
        <FiLogIn size={56} color="#4f46e5" style={{ marginBottom: '1rem' }} />
        <h1 className={`login-heading ${isVisible ? 'animate-slide-in-down' : 'opacity-0'}`}>
          Login
        </h1>
        <p className={`login-subheading ${isVisible ? 'animate-fade-in animation-delay-200' : 'opacity-0'}`}>
          Please log in to your account.
        </p>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="email" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-300' : 'opacity-0'}`}>
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={handleChange}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-400' : 'opacity-0'}`}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-500' : 'opacity-0'}`}>
              Password
            </label>
            <input
              type="password" // Corrected type to 'password'
              id="password"
              name="password"
              value={password}
              onChange={handleChange}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-600' : 'opacity-0'}`}
              placeholder="••••••••"
              required
            />
          </div>

          <label htmlFor="role">Role:</label>
          <select id="role" value={role} onChange={e => setRole(e.target.value)}>
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
            <option value="admin">Admin</option>
          </select>

          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>}

          <button
            type="submit"
            className={`submit-button ${isVisible ? 'animate-bounce-in animation-delay-700' : 'opacity-0'}`}
          >
            Login
          </button>
        </form>

        <p className={`forgot-password-text ${isVisible ? 'animate-fade-in animation-delay-850' : 'opacity-0'}`}>
          Forgot password?{' '}
          <a href="/forgot-password" className="forgot-password-link">
            Reset
          </a>
        </p>

        <p className={`register-text ${isVisible ? 'animate-fade-in animation-delay-800' : 'opacity-0'}`}>
          Don't Have an account? Please{' '}
          {/* Link is kept as per original, assuming react-router-dom is present in the broader app */}
          <a href="/register" className="register-link">
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;