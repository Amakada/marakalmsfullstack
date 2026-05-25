import React from 'react';
import './footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h4>About Us</h4>
          <ul>
            <li><a href="/about">Our Story</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/courses">Courses</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/register">Register</a></li>
            <li><a href="/login">Login</a></li>
            <li><a href="/home">Home</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Resources</h4>
          <ul>
            <li><a href="/courses">All Courses</a></li>
            <li><a href="/about">Instructors</a></li>
            <li><a href="/contact">Support</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Follow Us</h4>
          <ul>
            <li><a href="https://www.instagram.com/marakaeyanae/?hl=en">Instagram</a></li>
            <li><a href="https://x.com/AnthonyMaraka">Twitter</a></li>
            <li><a href="https://www.linkedin.com/in/anthony-maraka">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Anthony Maraka. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer; 