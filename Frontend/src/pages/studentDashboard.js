import './studentDashboard.css'; // Ensure this path is correct
import React, { useEffect, useState } from 'react';
import api from '../api'; // Assuming your API client is in ../api.js

const Student = () => {
    const [profile, setProfile] = useState(null);
    const [courses, setCourses] = useState([]); // All available courses
    const [enrolledCourses, setEnrolledCourses] = useState([]); // Courses the student is enrolled in
    const [progressMap, setProgressMap] = useState({}); // { courseId: progressPercentage }
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeSection, setActiveSection] = useState('allCourses'); // Default section
    const [actionLoading, setActionLoading] = useState(false); // For enroll action

    // Helper to check if a course is enrolled
    const isCourseEnrolled = (courseId) => {
        return enrolledCourses.some(enrolledCourse => enrolledCourse._id === courseId);
    };

    const handleEnroll = async (courseId) => {
        setActionLoading(true);
        try {
            const token = localStorage.getItem('token');
            // Assuming your API has an endpoint like '/courses/enroll/:courseId'
            const res = await api.post(`/courses/enroll/${courseId}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // Update enrolled courses state immediately
            // Find the newly enrolled course from `courses` state and add it to `enrolledCourses`
            const newEnrolledCourse = courses.find(course => course._id === courseId);
            if (newEnrolledCourse) {
                setEnrolledCourses(prev => [...prev, { ...newEnrolledCourse, enrollmentDate: new Date().toISOString() }]);
            }

            // Set initial progress for the newly enrolled course (e.g., 0%)
            setProgressMap(prev => ({
                ...prev,
                [courseId]: { progress: 0, completedLessons: 0, totalLessons: 0 } // Initialize progress
            }));

            alert('Successfully enrolled in the course!');
            setActiveSection('coursesEnrolled'); // Navigate to enrolled courses section
        } catch (err) {
            console.error('Enrollment error:', err);
            setError(err.response?.data?.message || 'Failed to enroll in the course.');
        } finally {
            setActionLoading(false);
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    setError('Authentication token not found. Please log in.');
                    setLoading(false);
                    return;
                }

                // Fetch user profile
                const resProfile = await api.get('/users/me', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setProfile(resProfile.data);

                // Fetch all courses
                const resCourses = await api.get('/courses', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setCourses(resCourses.data);

                // Fetch enrolled courses
                const resEnrolled = await api.get('/users/enrolled', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setEnrolledCourses(resEnrolled.data);

                // Fetch progress for each enrolled course
                const progressPromises = resEnrolled.data.map(async (course) => {
                    try {
                        const resProgress = await api.get(`/users/progress/${course._id}`, {
                            headers: { Authorization: `Bearer ${token}` }
                        });
                        return { courseId: course._id, progress: resProgress.data };
                    } catch (progressErr) {
                        console.warn(`Could not fetch progress for course ${course._id}:`, progressErr);
                        return { courseId: course._id, progress: { progress: 0, completedLessons: 0, totalLessons: 0 } }; // Default to 0 if error
                    }
                });

                const progressResults = await Promise.all(progressPromises);
                const progressObj = {};
                progressResults.forEach(({ courseId, progress }) => {
                    progressObj[courseId] = progress;
                });
                setProgressMap(progressObj);

            } catch (err) {
                console.error("Fetch data error:", err);
                const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch data';
                setError(errorMessage);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []); // Empty dependency array means this runs once on mount

    if (loading) return (
        <div className="dashboard-container student-dashboard">
            <div className="loading-message message info">Loading your dashboard...</div>
        </div>
    );
    if (error) return (
        <div className="dashboard-container student-dashboard">
            <div className="error-message message error">Error: {error}</div>
        </div>
    );

    // Sidebar links
    const sidebarLinks = [
        { key: 'allCourses', label: 'Browse Courses' }, // Renamed for clarity
        { key: 'coursesEnrolled', label: 'My Courses' }, // Renamed
        { key: 'studentsForum', label: 'Forum' },
        { key: 'questionsSection', label: 'Q&A' }, // Renamed
        { key: 'studentsProfile', label: 'Profile' }, // Renamed
    ];

    // Section renderers
    const renderSection = () => {
        switch (activeSection) {
            case 'allCourses':
                return (
                    <div className="dashboard-card">
                        <h2>Browse All Courses</h2>
                        {courses.length === 0 ? (
                            <p className="message info">No courses found in the system yet.</p>
                        ) : (
                            <ul className="all-courses-list">
                                {courses.map(course => (
                                    <li key={course._id}>
                                        <div>
                                            <h3>{course.title}</h3>
                                            <p>{course.description}</p>
                                            <small>Category: {course.category || 'N/A'} | Instructor: {course.instructor?.name || 'N/A'}</small>
                                        </div>
                                        {!isCourseEnrolled(course._id) ? (
                                            <button onClick={() => handleEnroll(course._id)} disabled={actionLoading}>
                                                {actionLoading ? 'Enrolling...' : 'Enroll Now'}
                                            </button>
                                        ) : (
                                            <button disabled className="enrolled-btn">Enrolled</button>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                );
            case 'coursesEnrolled':
                return (
                    <div className="dashboard-card">
                        <h2>My Enrolled Courses</h2>
                        {enrolledCourses.length === 0 ? (
                            <p className="message info">You are not enrolled in any courses yet. Go to "Browse Courses" to find one!</p>
                        ) : (
                            enrolledCourses.map(course => {
                                const progressData = progressMap[course._id] || { progress: 0, completedLessons: 0, totalLessons: 0 };
                                const courseProgress = Math.round(progressData.progress || 0); // Ensure it's a number and rounded

                                return (
                                    <div key={course._id} className="enrolled-course-item">
                                        <h3>{course.title}</h3>
                                        <p>{course.description}</p>
                                        {/* Progress Bar */}
                                        <div className="progress-container">
                                            <div className="progress-bar" style={{ width: `${courseProgress}%` }}>
                                                {courseProgress > 5 && `${courseProgress}%`} {/* Only show percentage if bar is wide enough */}
                                            </div>
                                        </div>
                                        <div className="progress-text">
                                            {courseProgress}% Complete ({progressData.completedLessons} / {progressData.totalLessons} Lessons)
                                        </div>
                                        {/* Potentially add a "Continue Learning" button here */}
                                        <button style={{marginTop: 'var(--spacing-md)'}}>Continue Learning</button>
                                    </div>
                                );
                            })
                        )}
                    </div>
                );
            case 'studentsForum':
                return (
                    <div className="dashboard-card">
                        <h2>Student Forum</h2>
                        <p className="message info">The student forum feature is currently under development. Check back soon!</p>
                    </div>
                );
            case 'questionsSection':
                return (
                    <div className="dashboard-card">
                        <h2>Questions & Answers</h2>
                        <p className="message info">This section for asking and answering questions will be available shortly!</p>
                    </div>
                );
            case 'studentsProfile':
                return (
                    <div className="dashboard-card">
                        <h2>My Profile</h2>
                        <p><strong>Name:</strong> {profile?.name}</p>
                        <p><strong>Email:</strong> {profile?.email}</p>
                        <p><strong>Role:</strong> {profile?.role ? profile.role.charAt(0).toUpperCase() + profile.role.slice(1) : 'N/A'}</p>
                        {/* Add more profile details if needed */}
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
                <div className="sidebar-title">Student Dashboard</div>
                <nav>
                    <ul>
                        {sidebarLinks.map(link => (
                            <li key={link.key}>
                                <button
                                    className={activeSection === link.key ? 'active' : ''}
                                    onClick={() => setActiveSection(link.key)}
                                >
                                    {link.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>
            <main className="dashboard-main">
                <div className="dashboard-container">
                    <header className="dashboard-header">
                        <div className="profile-photo-container">
                            <img
                                src={profile?.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.name || 'Student')}&background=0d6efd&color=fff&size=80`}
                                alt="Student"
                                className="profile-photo"
                            />
                        </div>
                        <h1>Student Dashboard</h1>
                        <p>Welcome back, {profile?.name || 'Student'}! Here's your learning journey.</p>
                    </header>
                    <section className="dashboard-cards">
                        {renderSection()}
                    </section>
                </div>
            </main>
        </div>
    );
};

export default Student;