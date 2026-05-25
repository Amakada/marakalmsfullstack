import './instructorDashboard.css'; // Ensure this path is correct
import React, { useEffect, useState } from 'react';
import api from '../api'; // Assuming your API client is in ../api.js

const Instructor = () => {
    const [profile, setProfile] = useState(null);
    const [courses, setCourses] = useState([]);
    const [students, setStudents] = useState([]); // Currently a placeholder
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [allCourses, setAllCourses] = useState([]);
    const [activeSection, setActiveSection] = useState('coursesYouTeach'); // Default section

    // Course creation state
    const [courseData, setCourseData] = useState({ title: '', description: '', category: '' }); // Added category
    const [courseMessage, setCourseMessage] = useState(null);
    const [courseError, setCourseError] = useState(null);
    const [addLoading, setAddLoading] = useState(false);

    // Edit course state
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editCourseData, setEditCourseData] = useState({ _id: '', title: '', description: '', category: '' }); // Added category
    const [deleteConfirmId, setDeleteConfirmId] = useState(null);
    const [actionLoading, setActionLoading] = useState(false); // For edit/delete actions

    const handleCourseChange = (e) => {
        setCourseData({ ...courseData, [e.target.name]: e.target.value });
    };

    const handleAddCourse = async (e) => {
        e.preventDefault();
        setCourseMessage(null);
        setCourseError(null);

        if (!courseData.title.trim() || !courseData.description.trim() || !courseData.category.trim()) {
            setCourseError('All fields (Title, Description, Category) are required.');
            return;
        }
        if (courseData.title.length < 3) {
            setCourseError('Title must be at least 3 characters.');
            return;
        }

        setAddLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await api.post('/courses', courseData, { headers: { Authorization: `Bearer ${token}` } });
            setCourseMessage('Course created successfully!');
            setCourseData({ title: '', description: '', category: '' }); // Clear form
            // Update allCourses and courses state in real time
            setAllCourses((prev) => [res.data, ...prev]);
            setCourses((prev) => [res.data, ...prev]);
        } catch (err) {
            setCourseError(err.response?.data?.message || 'Failed to create course');
        } finally {
            setAddLoading(false);
        }
    };

    // Edit course handlers
    const openEditModal = (course) => {
        setEditCourseData(course);
        setEditModalOpen(true);
    };

    const closeEditModal = () => {
        setEditModalOpen(false);
        setEditCourseData({ _id: '', title: '', description: '', category: '' });
    };

    const handleEditChange = (e) => {
        setEditCourseData({ ...editCourseData, [e.target.name]: e.target.value });
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        setCourseError(null); // Clear previous errors
        if (!editCourseData.title.trim() || !editCourseData.description.trim() || !editCourseData.category.trim()) {
            alert('All fields (Title, Description, Category) are required.');
            return;
        }
        if (editCourseData.title.length < 3) {
            alert('Title must be at least 3 characters.');
            return;
        }

        setActionLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await api.put(`/courses/${editCourseData._id}`, {
                title: editCourseData.title,
                description: editCourseData.description,
                category: editCourseData.category // Ensure category is sent
            }, { headers: { Authorization: `Bearer ${token}` } });
            const usersRes = await api.get('/users', { headers: { Authorization: `Bearer ${token}` } });
                setStudents(usersRes.data);

            // Update allCourses and courses state
            setAllCourses((prev) => prev.map(c => c._id === res.data._id ? res.data : c));
            setCourses((prev) => prev.map(c => c._id === res.data._id ? res.data : c));
            closeEditModal();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update course');
        } finally {
            setActionLoading(false);
        }
    };

    // Delete course handlers
    const handleDeleteCourse = async (id) => {
        setActionLoading(true);
        try {
            const token = localStorage.getItem('token');
            await api.delete(`/courses/${id}`, { headers: { Authorization: `Bearer ${token}` } });
            setAllCourses((prev) => prev.filter(c => c._id !== id));
            setCourses((prev) => prev.filter(c => c._id !== id)); // Also remove from courses you teach
            setDeleteConfirmId(null); // Hide confirmation
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to delete course');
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

                const profileRes = await api.get('/users/me', { headers: { Authorization: `Bearer ${token}` } });
                setProfile(profileRes.data);

                // Fetch courses taught by this instructor
                const coursesRes = await api.get('/users/instructor/courses', { headers: { Authorization: `Bearer ${token}` } });
                setCourses(coursesRes.data);

                // Fetch all courses for the All Courses List (assuming instructor/admin can see all)
                const allCoursesRes = await api.get('/courses', { headers: { Authorization: `Bearer ${token}` } });
                setAllCourses(allCoursesRes.data);

                // TODO: Implement fetching actual students list if available
                const allStudents = await api.get('/users', { headers: { Authorization: `Bearer ${token}` } });

                setStudents(allStudents.data);

            } catch (err) {
                const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch data';
                console.error("Fetch data error:", err); // Log the full error for debugging
                setError(errorMessage);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return (
        <div className="dashboard-container instructor-dashboard">
            <div className="loading-message">Loading dashboard data...</div>
        </div>
    );
    if (error) return (
        <div className="dashboard-container instructor-dashboard">
            <div className="error-message message error">Error: {error}</div>
        </div>
    );

    // Sidebar links (moved here for clarity, no functional change)
    const sidebarLinks = [
        { key: 'coursesYouTeach', label: 'My Courses' }, // Renamed for better UX
        { key: 'addCourse', label: 'Add New Course' }, // Dedicated section for adding
        { key: 'allCoursesList', label: 'Manage All Courses' },
        { key: 'studentsList', label: 'Students List' },
        { key: 'forums', label: 'Forums' },
        { key: 'profile', label: 'Profile' },
    ];

    // Section renderers
    const renderSection = () => {
        switch (activeSection) {
            case 'studentsList':
                return (
                    <div className="dashboard-card">
                        <h2>Students List</h2>
                        {students.length === 0 ? (
                            <p>No students enrolled in your courses yet.</p>
                        ) : (
                            <ul>
                                {students.map(student => (
                                    <li key={student._id}>
                                        <strong>{student.name}</strong> ({student.email})
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                );
            case 'addCourse':
                return (
                    <div className="dashboard-card add-course-form">
                        <h3>Add New Course</h3>
                        <form onSubmit={handleAddCourse}>
                            <input
                                name="title"
                                value={courseData.title}
                                onChange={handleCourseChange}
                                placeholder="Course Title"
                                required
                                minLength={3}
                            />
                            <input
                                name="category"
                                value={courseData.category}
                                onChange={handleCourseChange}
                                placeholder="Course Category (e.g., Programming, Design)"
                                required
                            />
                            <textarea
                                name="description"
                                value={courseData.description}
                                onChange={handleCourseChange}
                                placeholder="Course Description"
                                required
                            />
                            <button type="submit" disabled={addLoading}>
                                {addLoading ? 'Adding Course...' : 'Add Course'}
                            </button>
                            {courseMessage && <p className="message success">{courseMessage}</p>}
                            {courseError && <p className="message error">{courseError}</p>}
                        </form>
                    </div>
                );
            case 'allCoursesList':
                return (
                    <div className="dashboard-card">
                        <h2>Manage All Courses</h2>
                        {allCourses.length === 0 ? (
                            <p>No courses found in the system.</p>
                        ) : (
                            <table className="dashboard-table">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Description</th>
                                        <th>Category</th>
                                        <th>Instructor</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {allCourses.map(course => (
                                        <tr key={course._id}>
                                            <td data-label="Title">{course.title}</td>
                                            <td data-label="Description">{course.description}</td>
                                            <td data-label="Category">{course.category || 'N/A'}</td>
                                            <td data-label="Instructor">{course.instructor?.name || 'N/A'}</td>
                                            <td data-label="Actions">
                                                <button onClick={() => openEditModal(course)}>Edit</button>
                                                <button className="delete-btn" onClick={() => setDeleteConfirmId(course._id)}>Delete</button>
                                                {deleteConfirmId === course._id && (
                                                    <span className="delete-confirm-span">
                                                        Confirm?
                                                        <button onClick={() => handleDeleteCourse(course._id)} disabled={actionLoading}>Yes</button>
                                                        <button onClick={() => setDeleteConfirmId(null)} disabled={actionLoading}>No</button>
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                        {/* Edit Modal */}
                        {editModalOpen && (
                            <div className="modal-overlay">
                                <form onSubmit={handleEditSubmit} className="modal-content">
                                    <h3>Edit Course</h3>
                                    <input
                                        name="title"
                                        value={editCourseData.title}
                                        onChange={handleEditChange}
                                        placeholder="Course Title"
                                        required
                                    />
                                    <input
                                        name="category"
                                        value={editCourseData.category}
                                        onChange={handleEditChange}
                                        placeholder="Course Category"
                                        required
                                    />
                                    <textarea
                                        name="description"
                                        value={editCourseData.description}
                                        onChange={handleEditChange}
                                        placeholder="Course Description"
                                        required
                                    />
                                    <div className="modal-actions">
                                        <button type="button" onClick={closeEditModal} className="cancel-btn" disabled={actionLoading}>Cancel</button>
                                        <button type="submit" disabled={actionLoading}>{actionLoading ? 'Saving...' : 'Save Changes'}</button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                );
            case 'coursesYouTeach':
                return (
                    <div className="dashboard-card">
                        <h2>Courses You Teach</h2>
                        {courses.length === 0 ? (
                            <p>You are not currently teaching any courses. Go to "Add New Course" to create one!</p>
                        ) : (
                            <ul>
                                {courses.map(course => (
                                    <li key={course._id}>
                                        <strong>{course.title}</strong> - {course.description}
                                        <br />
                                        <small>Category: {course.category || 'N/A'}</small>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                );
            case 'forums':
                return (
                    <div className="dashboard-card">
                        <h2>Forums</h2>
                        <p>Forum feature coming soon!</p>
                    </div>
                );
            case 'profile':
                return (
                    <div className="dashboard-card">
                        <h2>Your Profile</h2>
                        <p><strong>Name:</strong> {profile?.name}</p>
                        <p><strong>Email:</strong> {profile?.email}</p>
                        <p><strong>Role:</strong> {profile?.role ? profile.role.charAt(0).toUpperCase() + profile.role.slice(1) : 'N/A'}</p>
                        {/* Add more profile details as needed */}
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
                <div className="sidebar-title">Instructor Dashboard</div>
                <nav> {/* Use nav for navigation links */}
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
                        <div>
                            <h1>Instructor Dashboard</h1>
                            <p>Welcome back, {profile?.name || 'Instructor'}! Here is your teaching overview.</p>
                        </div>
                        <div className="profile-photo-container">
                            <img
                                src={profile?.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.name || 'Instructor')}&background=4f46e5&color=fff&size=70`}
                                alt="Instructor"
                                className="profile-photo"
                            />
                        </div>
                    </header>
                    <section className="dashboard-cards">
                        {renderSection()}
                    </section>
                </div>
            </main>
        </div>
    );
};

export default Instructor;