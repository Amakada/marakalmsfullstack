import React, { useEffect, useState } from 'react';
import './contact.css';


const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    message: '' // Add message field
  });
  const [message, setMessage] = useState('');

  // Effect to trigger animations when the component mounts
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setMessage('Thank you for your message! We will get back to you soon.');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      message: '' // Clear message field
    }); // Clear form
    // In a real application, you would send this data to a backend server.
  };

  return (
    <div className="contact-page-container">
      <div className="contact-card">
        <h1 className={`contact-heading ${isVisible ? 'animate-slide-in-down' : 'opacity-0'}`}>
          Get in Touch
        </h1>
        <p className={`contact-subheading ${isVisible ? 'animate-fade-in animation-delay-200' : 'opacity-0'}`}>
          We'd love to hear from you! Please fill out the form below.
        </p>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="firstName" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-300' : 'opacity-0'}`}>
              Enter Your First Name:
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-400' : 'opacity-0'}`}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastName" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-500' : 'opacity-0'}`}>
              Enter Your Last Name:
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-600' : 'opacity-0'}`}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-700' : 'opacity-0'}`}>
              Enter Your Email:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-800' : 'opacity-0'}`}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phoneNumber" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-900' : 'opacity-0'}`}>
              Enter Your Phone Number:
            </label>
            <input
              type="tel" // Use type="tel" for phone numbers
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-1000' : 'opacity-0'}`}
              required
            />
          </div>

          {/* Message textarea field */}
          <div className="form-group">
            <label htmlFor="message" className={`form-label ${isVisible ? 'animate-fade-in-up animation-delay-1050' : 'opacity-0'}`}>
              Your Message:
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className={`form-input ${isVisible ? 'animate-fade-in animation-delay-1075' : 'opacity-0'}`}
              rows={4}
              required
            />
          </div>

          <button
            type="submit"
            className={`submit-button ${isVisible ? 'animate-bounce-in animation-delay-1100' : 'opacity-0'}`}
          >
            Send Message
          </button>
        </form>

        {message && (
          <div className={`success-message ${isVisible ? 'animate-fade-in animation-delay-1200' : 'opacity-0'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default Contact;