import React, { useEffect, useState } from 'react';

import './home.css';



const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [typedHeading, setTypedHeading] = useState("");
  const [typedSub, setTypedSub] = useState("");
  const headingText = "Empower Your Future with Our Training and Mentorship Program";
  const subText = "Unlock your potential with expert-led courses, personalized mentorship, and unparalleled guidance.";

  // Effect to trigger animations when the component mounts
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Typewriter effect with repeat every 3 seconds
  useEffect(() => {
    if (!isVisible) return;
    let i = 0, j = 0;
    let headingInterval, subInterval, restartTimeout;

    function typeHeading() {
      setTypedHeading("");
      setTypedSub("");
      i = 0;
      headingInterval = setInterval(() => {
        setTypedHeading((prev) => prev + headingText[i]);
        i++;
        if (i >= headingText.length) {
          clearInterval(headingInterval);
          setTimeout(typeSub, 400); // Short pause before sub
        }
      }, 70);
    }

    function typeSub() {
      setTypedSub("");
      j = 0;
      subInterval = setInterval(() => {
        setTypedSub((prev) => prev + subText[j]);
        j++;
        if (j >= subText.length) {
          clearInterval(subInterval);
          restartTimeout = setTimeout(typeHeading, 3000); // Wait 3s, then restart
        }
      }, 40);
    }

    typeHeading();

    return () => {
      clearInterval(headingInterval);
      clearInterval(subInterval);
      clearTimeout(restartTimeout);
    };
  }, [isVisible]);

  const featuredCoursesData = [
    {
      title: 'Fullstack Web Development',
      description: 'Master MERN stack to build dynamic web applications.',
      icon: '💻'
    },
    {
      title: 'Cybersecurity',
      description: 'Learn to protect digital systems and data from threats.',
      icon: '🛡️'
    },
    {
      title: 'Data Analysis',
      description: 'Extract insights from data using Python and powerful tools.',
      icon: '📊'
    },
    {
      title: 'Digital Marketing',
      description: 'Grow businesses online with effective marketing strategies.',
      icon: '📈'
    }
  ];

  return (
    <div className="home-page-container">
      <div className="home-content-wrapper">
        <h1 className={`home-main-heading ${isVisible ? 'animate-slide-in-down' : 'opacity-0'}`}>
        Empower Your Future with Our Training and Mentorship Program
        </h1>
        <p className={`home-sub-heading ${isVisible ? 'animate-fade-in animation-delay-200' : 'opacity-0'}`}>
         Unlock Your Pontential with Expert Led Courses And Personalized Mentorship
        </p>

        <div className="features-grid">
          {/* Feature 1: Courses */}
          <div className={`feature-card ${isVisible ? 'animate-fade-in-up animation-delay-400' : 'opacity-0'}`}>
            <span className="feature-icon">📚</span> {/* Books icon for courses */}
            <h3 className="feature-title">We Offer a Comprehensive Collection of Courses</h3>
            <p className="feature-description">
              Dive deep into Cybersecurity, Fullstack Web Development, Data Analysis, and Digital Marketing with our structured programs.
            </p>
          </div>

          {/* Feature 2: Mentorship */}
          <div className={`feature-card ${isVisible ? 'animate-fade-in-up animation-delay-600' : 'opacity-0'}`}>
            <span className="feature-icon">🧑‍🏫</span> {/* Teacher/Mentor icon */}
            <h3 className="feature-title">Personalized Mentorship</h3>
            <p className="feature-description">
              Receive one-on-one guidance from industry experts to accelerate your learning and career growth.
            </p>
          </div>

          {/* Feature 3: Guidance */}
          <div className={`feature-card ${isVisible ? 'animate-fade-in-up animation-delay-800' : 'opacity-0'}`}>
            <span className="feature-icon">🧭</span> {/* Compass/Guidance icon */}
            <h3 className="feature-title">Career Guidance & Support</h3>
            <p className="feature-description">
              Navigate your career path with our dedicated support, resources, and job placement assistance.
            </p>
          </div>
        </div>

        {/* New Section for Featured Courses */}
        <div className={`featured-courses-section ${isVisible ? 'animate-fade-in animation-delay-1100' : 'opacity-0'}`}>
          <h2 className={`featured-courses-heading ${isVisible ? 'animate-slide-in-down animation-delay-1200' : 'opacity-0'}`}>
            Our Key Programs
          </h2>
          <div className="featured-courses-grid">
            {featuredCoursesData.map((course, index) => (
              <div
                key={index}
                className={`course-card ${isVisible ? `animate-fade-in-up animation-delay-${1300 + index * 100}` : 'opacity-0'}`}
              >
                <div className="course-icon">{course.icon}</div>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-description">{course.description}</p>
                <button className="course-button">Learn More</button>
              </div>
            ))}
          </div>
        </div>

        <button
          className={`call-to-action-button ${isVisible ? 'animate-bounce-in animation-delay-1800' : 'opacity-0'}`}
        >
          Start Learning Today!
        </button>
      </div>
    </div>
  );
};


export default Home;    