import './adminDashboard.css'; // Ensure this path is correct
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate for redirection
import api from '../api'; // Assuming your API client is in ../api.js

const Admin = () => {
    const [profile, setProfile] = useState(null);
    const [users, setUsers] = useState([]); // All users (students, instructors, admins)
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeSection, setActiveSection] = useState('allInstructors'); // Default sidebar navigation

    const navigate = useNavigate(); // Initialize useNavigate for redirection

    // Add user creation form state
    const [addUserData, setAddUserData] = useState({ name: '', email: '', password: '', role: 'student' });
    const [addUserMessage, setAddUserMessage] = useState(null);
    const [addUserError, setAddUserError] = useState(null);
    const [addUserLoading, setAddUserLoading] = useState(false); // New loading state for user add

    const handleAddUserChange = (e) => {
        setAddUserData({ ...addUserData, [e.target.name]: e.target.value });
    };

    const handleAddUser = async (e) => {
        e.preventDefault();
        setAddUserMessage(null);
        setAddUserError(null);
        setAddUserLoading(true); // Start loading

        // Basic validation
        if (!addUserData.name.trim() || !addUserData.email.trim() || !addUserData.password.trim()) {
            setAddUserError('All fields are required.');
            setAddUserLoading(false);
            return;
        }
        if (addUserData.password.length < 6) { // Example password length validation
            setAddUserError('Password must be at least 6 characters.');
            setAddUserLoading(false);
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const res = await api.post('/users/add', addUserData, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }
            });
            setAddUserMessage('User added successfully!');
            setAddUserData({ name: '', email: '', password: '', role: 'student' }); // Reset form
            // Optionally, refresh the users list to show the new user
            const usersRes = await api.get('/users', { headers: { Authorization: `Bearer ${token}` } });
            setUsers(usersRes.data);
        } catch (err) {
            setAddUserError(err.response?.data?.message || 'Failed to add user');
        } finally {
            setAddUserLoading(false); // End loading
        }
    };

    // Course management states (for All Courses section)
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editCourseData, setEditCourseData] = useState({ _id: '', title: '', description: '', category: '' }); // Added category
    const [deleteConfirmId, setDeleteConfirmId] = useState(null);
    const [actionLoading, setActionLoading] = useState(false); // For edit/delete course actions
    const [allCourses, setAllCourses] = useState([]); // All courses fetched for the admin

    // Add course form state
    const [addCourseData, setAddCourseData] = useState({ title: '', description: '', category: '' }); // Added category
    const [addCourseMessage, setAddCourseMessage] = useState(null);
    const [addCourseError, setAddCourseError] = useState(null);
    const [addCourseLoading, setAddCourseLoading] = useState(false); // New loading state for course add

    const handleAddCourseChange = (e) => {
        setAddCourseData({ ...addCourseData, [e.target.name]: e.target.value });
    };

    const handleAddCourse = async (e) => {
        e.preventDefault();
        setAddCourseMessage(null);
        setAddCourseError(null);
        if (!addCourseData.title.trim() || !addCourseData.description.trim() || !addCourseData.category.trim()) {
            setAddCourseError('Title, description, and category are required.');
            return;
        }
        if (addCourseData.title.length < 3) {
            setAddCourseError('Title must be at least 3 characters.');
            return;
        }
        setAddCourseLoading(true); // Start loading
        try {
            const token = localStorage.getItem('token');
            const res = await api.post('/courses', addCourseData, { headers: { Authorization: `Bearer ${token}` } });
            setAddCourseMessage('Course created successfully!');
            setAddCourseData({ title: '', description: '', category: '' }); // Reset form
            setAllCourses((prev) => [res.data, ...prev]); // Add new course to the list
        } catch (err) {
            setAddCourseError(err.response?.data?.message || 'Failed to create course');
        } finally {
            setAddCourseLoading(false); // End loading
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

                const usersRes = await api.get('/users', { headers: { Authorization: `Bearer ${token}` } });
                setUsers(usersRes.data);

                const allCoursesRes = await api.get('/courses', { headers: { Authorization: `Bearer ${token}` } });
                setAllCourses(allCoursesRes.data);

            } catch (err) {
                const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch data';
                console.error("Fetch data error:", err);
                setError(errorMessage);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Edit course handlers
    const openEditModal = (course) => {
        setEditCourseData(course);
        setEditModalOpen(true);
    };

    const closeEditModal = () => {
        setEditModalOpen(false);
        setEditCourseData({ _id: '', title: '', description: '', category: '' }); // Reset
    };

    const handleEditChange = (e) => {
        setEditCourseData({ ...editCourseData, [e.target.name]: e.target.value });
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        setActionLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await api.put(`/courses/${editCourseData._id}`, {
                title: editCourseData.title,
                description: editCourseData.description,
                category: editCourseData.category // Ensure category is sent
            }, { headers: { Authorization: `Bearer ${token}` } });
            setAllCourses((prev) => prev.map(c => c._id === res.data._id ? res.data : c));
            closeEditModal();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update course'); // Using alert for simplicity, consider a custom modal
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
            setDeleteConfirmId(null); // Hide confirmation
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to delete course'); // Using alert for simplicity, consider a custom modal
        } finally {
            setActionLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token'); // Clear the token
        navigate('/login'); // Redirect to login page
    };

    if (loading) return (
        <div className="dashboard-container admin-dashboard">
            <div className="loading-message message info">Loading admin dashboard...</div>
        </div>
    );
    if (error) return (
        <div className="dashboard-container admin-dashboard">
            <div className="error-message message error">Error: {error}</div>
        </div>
    );

    // Sidebar links
    const sidebarLinks = [
        { key: 'allInstructors', label: 'Manage Instructors' },
        { key: 'allStudents', label: 'Manage Students' },
        { key: 'allCourses', label: 'Manage Courses' },
        { key: 'addUser', label: 'Add New User' }, // Dedicated section for adding user
        { key: 'forums', label: 'Platform Forums' },
        { key: 'adminProfile', label: 'My Profile' },
        { key: 'logout', label: 'Logout', action: handleLogout }, // Added logout link with action
    ];

    // Section renderers
    const renderSection = () => {
        switch (activeSection) {
            case 'allInstructors':
                return (
                    <div className="dashboard-card full-width">
                        <h2>All Instructors</h2>
                        {users.filter(u => u.role === 'instructor').length === 0 ? (
                            <p className="message info">No instructors found.</p>
                        ) : (
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.filter(u => u.role === 'instructor').map(user => (
                                        <tr key={user._id}>
                                            <td>{user.name}</td>
                                            <td>{user.email}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                );
            case 'allStudents':
                return (
                    <div className="dashboard-card full-width">
                        <h2>All Students</h2>
                        {users.filter(u => u.role === 'student').length === 0 ? (
                            <p className="message info">No students found.</p>
                        ) : (
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.filter(u => u.role === 'student').map(user => (
                                        <tr key={user._id}>
                                            <td>{user.name}</td>
                                            <td>{user.email}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                );
            case 'addUser':
                return (
                    <div className="dashboard-card add-user-form full-width">
                        <h3>Add New User</h3>
                        <form onSubmit={handleAddUser}>
                            <input name="name" value={addUserData.name} onChange={handleAddUserChange} placeholder="Name" required />
                            <input name="email" value={addUserData.email} onChange={handleAddUserChange} placeholder="Email" type="email" required />
                            <input name="password" value={addUserData.password} onChange={handleAddUserChange} placeholder="Password" type="password" required />
                            <select name="role" value={addUserData.role} onChange={handleAddUserChange} required>
                                <option value="student">Student</option>
                                <option value="instructor">Instructor</option>
                                <option value="admin">Admin</option>
                            </select>
                            <button type="submit" disabled={addUserLoading}>
                                {addUserLoading ? 'Adding User...' : 'Add User'}
                            </button>
                            {addUserMessage && <p className="message success">{addUserMessage}</p>}
                            {addUserError && <p className="message error">{addUserError}</p>}
                        </form>
                    </div>
                );
            case 'allCourses':
                return (
                    <div className="dashboard-card full-width">
                        <h2>Manage All Courses</h2>
                        <div className="add-course-form">
                            <h3>Add New Course</h3>
                            <form onSubmit={handleAddCourse}>
                                <input name="title" value={addCourseData.title} onChange={handleAddCourseChange} placeholder="Course Title" required minLength={3} />
                                <input name="category" value={addCourseData.category} onChange={handleAddCourseChange} placeholder="Course Category (e.g., Programming, Design)" required />
                                <textarea name="description" value={addCourseData.description} onChange={handleAddCourseChange} placeholder="Course Description" required />
                                <button type="submit" disabled={addCourseLoading}>{addCourseLoading ? 'Adding Course...' : 'Add Course'}</button>
                                {addCourseMessage && <p className="message success">{addCourseMessage}</p>}
                                {addCourseError && <p className="message error">{addCourseError}</p>}
                            </form>
                        </div>

                        {allCourses.length === 0 ? (
                            <p className="message info">No courses found. Add a new course above!</p>
                        ) : (
                            <div className="course-table-container">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>Course Title</th>
                                            <th>Description</th>
                                            <th>Category</th>
                                            <th>Instructor Name</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {allCourses.map(course => (
                                            <tr key={course._id}>
                                                <td>{course.title}</td>
                                                <td>{course.description}</td>
                                                <td>{course.category || 'N/A'}</td>
                                                <td>{course.instructor?.name || 'N/A'}</td>
                                                <td>
                                                    <div className="action-buttons">
                                                        <button onClick={() => openEditModal(course)}>Edit</button>
                                                        <button className="delete-btn" onClick={() => setDeleteConfirmId(course._id)}>Delete</button>
                                                        {deleteConfirmId === course._id && (
                                                            <span className="delete-confirm-span">
                                                                Confirm?
                                                                <button onClick={() => handleDeleteCourse(course._id)} disabled={actionLoading}>Yes</button>
                                                                <button onClick={() => setDeleteConfirmId(null)} disabled={actionLoading}>No</button>
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* Edit Modal (remains the same, but styled by CSS) */}
                        {editModalOpen && (
                            <div className="modal-overlay">
                                <form onSubmit={handleEditSubmit} className="modal-content">
                                    <h3>Edit Course</h3>
                                    <input name="title" value={editCourseData.title} onChange={handleEditChange} placeholder="Course Title" required />
                                    <input name="category" value={editCourseData.category} onChange={handleEditChange} placeholder="Course Category" required />
                                    <textarea name="description" value={editCourseData.description} onChange={handleEditChange} placeholder="Course Description" required />
                                    <div className="modal-actions">
                                        <button type="button" onClick={closeEditModal} className="cancel-btn" disabled={actionLoading}>Cancel</button>
                                        <button type="submit" disabled={actionLoading}>{actionLoading ? 'Saving...' : 'Save Changes'}</button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                );
            case 'forums':
                return (
                    <div className="dashboard-card full-width">
                        <h2>Platform Forums</h2>
                        <p className="message info">Forum management features coming soon!</p>
                    </div>
                );
            case 'adminProfile':
                return (
                    <div className="dashboard-card full-width">
                        <h2>My Profile</h2>
                        <p><strong>Name:</strong> {profile?.name}</p>
                        <p><strong>Email:</strong> {profile?.email}</p>
                        <p><strong>Role:</strong> {profile?.role ? profile.role.charAt(0).toUpperCase() + profile.role.slice(1) : 'N/A'}</p>
                        {profile?.photo && (
                            <div className="profile-photo-container">
                                <img
                                    src={profile.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.name || 'Admin')}&background=1a73e8&color=fff&size=80`}
                                    alt="Admin"
                                    className="profile-photo"
                                />
                            </div>
                        )}
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
                <div className="sidebar-title">Admin Dashboard</div>
                <nav>
                    <ul>
                        {sidebarLinks.map(link => (
                            <li key={link.key}>
                                <button
                                    className={activeSection === link.key ? 'active' : ''}
                                    onClick={() => link.action ? link.action() : setActiveSection(link.key)}
                                >
                                    {link.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>
            <main className="dashboard-main">
                <div className="dashboard-container admin-dashboard">
                    <header className="dashboard-header">
                        <h1>Admin Dashboard</h1>
                        <p>Welcome, {profile?.name || 'Admin'}! Here is your platform overview.</p>
                    </header>
                    <section className="dashboard-cards">
                        {renderSection()}
                    </section>
                </div>
            </main>
        </div>
    );
};

export default Admin;