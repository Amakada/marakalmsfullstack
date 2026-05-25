import React, { useEffect, useState } from 'react';

import './courses.css';
import api from '../api';


const Courses = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Effect to trigger animations when the component mounts
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Backend fetch logic using axios
  const [coursesData, setCoursesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get('/courses'); // This endpoint is already correct
        setCoursesData(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch courses');
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  // Static list of courses (as in home page, but with more details)
  const staticCourses = [
    {
      title: 'Fullstack Web Development (MERN Stack)',
      category: 'Web Development',
      description: 'This comprehensive MERN Stack course covers everything from HTML, CSS, and JavaScript basics to advanced backend development with Node.js, Express, MongoDB, and React. You will build real-world projects, learn deployment, authentication, REST APIs, and best practices for scalable web applications.',
      icon: '💻',
      duration: '6 months',
      price: 'Ksh. 60,000',
      detailedDescription: 'The MERN Stack curriculum is designed to take you from beginner to job-ready fullstack developer. You will master both frontend and backend, work with databases, and deploy your applications to the cloud.',
      units: [
        'HTML, CSS, and JavaScript Fundamentals',
        'Version Control with Git & GitHub',
        'React.js (Components, State, Props, Hooks)',
        'Node.js & Express.js Backend Development',
        'MongoDB & Mongoose for Data Storage',
        'RESTful API Design & Authentication',
        'Deployment (Heroku, Netlify, Vercel)',
        'Project Work & Portfolio Building'
      ]
    },
    {
      title: 'Cybersecurity',
      category: 'Security',
      description: 'Learn to protect digital systems and data from threats, covering network security, ethical hacking, and more. Includes hands-on labs and real-world scenarios.',
      icon: '🛡️',
      duration: '6 months',
      price: 'Ksh. 48,000',
      detailedDescription: 'This course provides a solid foundation in cybersecurity principles, tools, and techniques. You will learn how to secure networks, perform penetration testing, and respond to incidents.',
      units: [
        'Introduction to Cybersecurity',
        'Network Security Fundamentals',
        'Cryptography Basics',
        'Ethical Hacking & Penetration Testing',
        'Security Operations & Incident Response',
        'Web Application Security',
        'Risk Management & Compliance',
        'Capstone Project'
      ]
    },
    {
      title: 'Data Analysis',
      category: 'Data',
      description: 'Extract insights from data using Python, Excel, and powerful tools. Includes real-world projects and data visualization.',
      icon: '📊',
      duration: '6 months',
      price: 'Ksh. 36,000',
      detailedDescription: 'Gain practical skills in data analysis, statistics, and visualization. You will work with datasets, use Python libraries, and present your findings effectively.',
      units: [
        'Excel for Data Analysis',
        'Python Programming Basics',
        'Data Cleaning & Preparation',
        'Exploratory Data Analysis',
        'Data Visualization (Matplotlib, Seaborn)',
        'Statistical Analysis',
        'Introduction to Machine Learning',
        'Final Data Project'
      ]
    },
    {
      title: 'Digital Marketing',
      category: 'Marketing',
      description: 'Grow businesses online with effective marketing strategies, SEO, social media, and analytics. Includes campaign planning and analytics.',
      icon: '📈',
      duration: '6 months',
      price: 'Ksh. 24,000',
      detailedDescription: 'Learn the latest digital marketing techniques, from SEO and content marketing to paid advertising and analytics. Develop and execute real campaigns.',
      units: [
        'Introduction to Digital Marketing',
        'Content Marketing & Blogging',
        'Search Engine Optimization (SEO)',
        'Social Media Marketing',
        'Email Marketing',
        'Google Ads & Paid Campaigns',
        'Analytics & Reporting',
        'Digital Marketing Strategy Project'
      ]
    },
    {
      title: 'Project Management',
      category: 'Management',
      description: 'Master the art of leading projects from initiation to completion using industry-standard methodologies and tools.',
      icon: '📋',
      duration: '5 months',
      price: 'Ksh. 40,000',
      detailedDescription: 'This course covers the essentials of project management, including planning, execution, monitoring, and closing. Learn to manage teams, budgets, and timelines effectively.',
      units: [
        'Introduction to Project Management',
        'Project Planning & Scheduling',
        'Risk Management',
        'Budgeting & Cost Control',
        'Agile & Scrum Fundamentals',
        'Team Leadership',
        'Project Monitoring & Reporting',
        'Project Closure & Evaluation'
      ]
    },
    {
      title: 'Cloud Computing Course',
      category: 'IT & Cloud',
      description: 'Learn the fundamentals of cloud computing, including deployment, management, and security of cloud services.',
      icon: '☁️',
      duration: '4 months',
      price: 'Ksh. 45,000',
      detailedDescription: 'Gain hands-on experience with leading cloud platforms, understand cloud architecture, and learn to deploy scalable applications.',
      units: [
        'Cloud Computing Basics',
        'Cloud Service Models (IaaS, PaaS, SaaS)',
        'AWS, Azure, and Google Cloud Overview',
        'Cloud Security & Compliance',
        'Deploying Applications to the Cloud',
        'Serverless Computing',
        'Cloud Storage & Databases',
        'Cost Optimization in the Cloud'
      ]
    },
    {
      title: 'Mobile Application Development',
      category: 'Development',
      description: 'Build modern mobile applications for Android and iOS using popular frameworks and tools.',
      icon: '📱',
      duration: '6 months',
      price: 'Ksh. 55,000',
      detailedDescription: 'This course teaches you to design, develop, and deploy mobile apps using React Native and Flutter. Learn UI/UX, APIs, and app store deployment.',
      units: [
        'Mobile App Fundamentals',
        'UI/UX Design for Mobile',
        'React Native Basics',
        'Flutter Basics',
        'Working with APIs',
        'State Management',
        'Testing & Debugging',
        'Publishing to App Stores'
      ]
    },
    {
      title: 'Desktop Application Development',
      category: 'Development',
      description: 'Create powerful desktop applications for Windows, macOS, and Linux using modern frameworks.',
      icon: '🖥️',
      duration: '5 months',
      price: 'Ksh. 50,000',
      detailedDescription: 'Learn to build cross-platform desktop apps using Electron and .NET. Cover UI design, file handling, and deployment.',
      units: [
        'Desktop App Architecture',
        'Electron.js Fundamentals',
        'C# and .NET for Desktop',
        'UI Design for Desktop',
        'File System Access',
        'Database Integration',
        'Packaging & Deployment',
        'Cross-Platform Considerations'
      ]
    },
    {
      title: 'AI Software Engineering',
      category: 'AI & Data',
      description: 'Dive into artificial intelligence and machine learning software development, from algorithms to deployment.',
      icon: '🤖',
      duration: '7 months',
      price: 'Ksh. 70,000',
      detailedDescription: 'This advanced course covers AI concepts, machine learning, neural networks, and building intelligent applications.',
      units: [
        'Introduction to AI',
        'Python for AI',
        'Machine Learning Algorithms',
        'Deep Learning & Neural Networks',
        'Natural Language Processing',
        'AI Model Deployment',
        'Ethics in AI',
        'Capstone AI Project'
      ]
    }
  ];

  // State for search/filter
  // Removed searchCategory (category filter)
  const [searchName, setSearchName] = useState('');
  const [dropdownName, setDropdownName] = useState('');

  // Add fallback category to backend courses (category still used for display, not filtering)
  const backendCoursesWithCategory = coursesData.map(course => ({
    ...course,
    category: course.category || 'Other',
  }));

  // Removed allCategories (category filter)

  // Get unique course names from both static and backend courses
  const allCourseNames = Array.from(new Set([
    ...staticCourses.map(c => c.title),
    ...backendCoursesWithCategory.map(c => c.title)
  ]));

  // Filtered courses
  const filteredStaticCourses = staticCourses.filter(course => {
    const matchesName = searchName ? course.title.toLowerCase().includes(searchName.toLowerCase()) : true;
    const matchesDropdown = dropdownName ? course.title === dropdownName : true;
    return matchesName && matchesDropdown;
  });
  const filteredBackendCourses = backendCoursesWithCategory.filter(course => {
    const matchesName = searchName ? course.title.toLowerCase().includes(searchName.toLowerCase()) : true;
    const matchesDropdown = dropdownName ? course.title === dropdownName : true;
    return matchesName && matchesDropdown;
  });

  // Reset expandedIndex when filter changes
  useEffect(() => {
    setExpandedIndex(null);
  }, [searchName, dropdownName]);

  // State for expanded course details
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [unitsOpen, setUnitsOpen] = useState({});

  const handleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const handleUnitsToggle = (index) => {
    setUnitsOpen((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="courses-page-container">
      <div className="courses-header-section">
        <h1 className={`courses-main-heading ${isVisible ? 'animate-slide-in-down' : 'opacity-0'}`}>Our Popular Courses</h1>
        <p className={`courses-sub-heading ${isVisible ? 'animate-fade-in animation-delay-200' : 'opacity-0'}`}>Explore a diverse range of programs designed to equip you with in-demand skills for the future.</p>
        {/* Search bar for filtering by category, name, and dropdown */}
        <div style={{ margin: '1.5rem 0', textAlign: 'center', display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
          <input
            type="text"
            value={searchName}
            onChange={e => setSearchName(e.target.value)}
            placeholder="Type course name..."
            style={{ padding: '0.5rem 1rem', borderRadius: '0.5rem', border: '1px solid #ccc', minWidth: 180 }}
          />
          <select
            value={dropdownName}
            onChange={e => setDropdownName(e.target.value)}
            style={{ padding: '0.5rem 1rem', borderRadius: '0.5rem', border: '1px solid #ccc', minWidth: 180 }}
          >
            <option value="">All Course Names</option>
            {allCourseNames.map(name => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Static Courses Section */}
      <div className="courses-grid">
        {filteredStaticCourses.length === 0 ? (
          <div style={{ textAlign: 'center', width: '100%' }}>No courses found for this category.</div>
        ) : filteredStaticCourses.map((course, index) => (
          <div
            key={course.title}
            className={`course-card${expandedIndex === index ? ' expanded' : ''} ${isVisible ? `animate-fade-in-up animation-delay-${300 + index * 100}` : 'opacity-0'}`}
            style={{ minWidth: '260px', maxWidth: '350px', margin: 'auto', cursor: 'pointer' }}
            onClick={() => handleExpand(index)}
            aria-expanded={expandedIndex === index}
          >
            <div className="course-icon" style={{ fontSize: '2.5rem' }}>{course.icon}</div>
            <h2 className="course-title">{course.title}</h2>
            <p className="course-description">{course.description}</p>
            <p className="course-duration"><strong>Duration:</strong> {course.duration}</p>
            <p className="course-price"><strong>Price:</strong> {course.price}</p>
            <button
              className="course-button"
              onClick={e => {
                e.stopPropagation();
                alert('Enrollment coming soon!');
              }}
              tabIndex={0}
            >
              Enroll
            </button>
            {/* Expanded details */}
            {expandedIndex === index && (
              <div className="course-details">
                <p style={{ fontWeight: 'bold' }}>About this course:</p>
                <p>{course.detailedDescription}</p>
                <div>
                  <button
                    className="course-button"
                    style={{ background: '#eee', color: '#333', marginTop: '0.5rem', marginBottom: '0.5rem', fontSize: '1rem' }}
                    onClick={e => { e.stopPropagation(); handleUnitsToggle(index); }}
                    tabIndex={0}
                  >
                    {unitsOpen[index] ? 'Hide Units ▲' : 'Show Units ▼'}
                  </button>
                  {unitsOpen[index] && (
                    <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>
                      {course.units.map((unit, i) => (
                        <li key={i} style={{ marginBottom: '0.3rem' }}>{unit}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Backend Courses Section */}
      {loading ? (
        <div>Loading courses from backend...</div>
      ) : error ? (
        <div style={{ color: 'red' }}>{error}</div>
      ) : (
        <div className="courses-grid">
          {filteredBackendCourses.length === 0 ? (
            <div style={{ textAlign: 'center', width: '100%' }}>No courses found for this category.</div>
          ) : filteredBackendCourses.map((course, index) => (
            <div
              key={course._id || index}
              className={`course-card ${isVisible ? `animate-fade-in-up animation-delay-${300 + index * 100}` : 'opacity-0'}`}
              style={{ minWidth: '260px', maxWidth: '350px', margin: 'auto' }}
            >
              <div className="course-icon">📚</div>
              <h2 className="course-title">{course.title}</h2>
              <p className="course-description">{course.description}</p>
              {course.category && <p className="course-category"><strong>Category:</strong> {course.category}</p>}
              <p className="course-stack">{course.instructor?.name ? `Instructor: ${course.instructor.name}` : ''}</p>
              <button className="course-button">Learn More</button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default Courses;