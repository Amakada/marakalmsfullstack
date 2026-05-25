import React, { useEffect, useState } from 'react';
import { Briefcase, Users, Star } from 'lucide-react'; // Importing icons from lucide-react
import './about.css'; // Import the CSS file


const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  // Remove typewriter state and logic
  // const [typedText, setTypedText] = useState("");
  // const headingText = "Innovate. Create. Inspire.";

  // Use useEffect to trigger animations when component mounts
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Remove typewriter effect
  // useEffect(() => { ... }, [isVisible]);

  return (
    <div className="about-page-container">
      {/* Main container */}
      <div className="about-card">

        {/* Left Section: Image or Illustration (Placeholder) */}
        <div className="about-left-section">
          <div className="about-left-content">
            <h2 className={`about-heading-left ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              Innovate. Create. Inspire.
            </h2>
            <p className={`about-paragraph-left ${isVisible ? 'animate-fade-in-up animation-delay-200' : 'opacity-0'}`}>
              Transforming ideas into impactful realities.
            </p>
            {/* Placeholder image/svg - consider replacing with actual image or a more complex SVG */}
            <svg
              className={`about-svg-icon ${isVisible ? 'animate-fade-in-scale' : 'opacity-0'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              ></path>
            </svg>
          </div>
        </div>

        {/* Right Section: Content */}
        <div className="about-right-section">
          <h1 className={`about-heading-right ${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            About Our Vision
          </h1>

          <p className={`about-paragraph-right ${isVisible ? 'animate-fade-in animation-delay-300' : 'opacity-0'}`}>
            Welcome to our journey of excellence. We are a dedicated team passionate about delivering
            innovative solutions and exceptional experiences. Our core values drive us to continuously
            push boundaries and create lasting impact for our clients and community.
          </p>

          {/* Key Differentiators Section */}
          <div className="about-differentiators-grid">
            <div className={`about-differentiator-item-blue ${isVisible ? 'animate-fade-in-left animation-delay-500' : 'opacity-0'}`}>
              <Briefcase className="about-icon-blue" size={28} />
              <div>
                <h3 className="about-item-heading-blue">Our Expertise</h3>
                <p className="about-item-paragraph">
                  Years of experience in developing cutting-edge solutions across various industries.
                </p>
              </div>
            </div>
            <div className={`about-differentiator-item-green ${isVisible ? 'animate-fade-in-right animation-delay-600' : 'opacity-0'}`}>
              <Users className="about-icon-green" size={28} />
              <div>
                <h3 className="about-item-heading-green">Dedicated Team</h3>
                <p className="about-item-paragraph">
                  A collaborative group of professionals committed to your success.
                </p>
              </div>
            </div>
            <div className={`about-differentiator-item-purple ${isVisible ? 'animate-fade-in-left animation-delay-700' : 'opacity-0'}`}>
              <Star className="about-icon-purple" size={28} />
              <div>
                <h3 className="about-item-heading-purple">Client-Centric Approach</h3>
                <p className="about-item-paragraph">
                  Putting your needs first to achieve remarkable outcomes together.
                </p>
              </div>
            </div>
            <div className={`about-differentiator-item-red ${isVisible ? 'animate-fade-in-right animation-delay-800' : 'opacity-0'}`}>
              <Briefcase className="about-icon-red" size={28} />
              <div>
                <h3 className="about-item-heading-red">Global Impact</h3>
                <p className="about-item-paragraph">
                  Our solutions resonate worldwide, fostering innovation and progress.
                </p>
              </div>
            </div>
          </div>

          <button
            className={`about-button ${isVisible ? 'animate-bounce-in animation-delay-1000' : 'opacity-0'}`}
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;