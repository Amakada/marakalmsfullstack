const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/authMiddleware');

// Get current user profile
router.get('/me', auth, userController.getProfile);
// Get all users (admin only)
router.get('/', auth, userController.getAllUsers);
// Get instructor's courses
router.get('/instructor/courses', auth, userController.getInstructorCourses);

// Add user (admin only)
router.post('/add', auth, userController.addUser);
router.post('/enroll', auth, userController.enrollInCourse);
router.get('/enrolled', auth, userController.getEnrolledCourses);
router.get('/progress/:courseId', auth, userController.getCourseProgress);
router.put('/photo', auth, userController.updatePhoto);

module.exports = router; 