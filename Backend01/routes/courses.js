const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const auth = require('../middleware/authMiddleware');

// Create course (instructor/admin only)
router.post('/', auth, courseController.createCourse);
// Get all courses
router.get('/', courseController.getCourses);
// Get course by id
router.get('/:id', courseController.getCourseById);
// Update course (instructor/admin only)
router.put('/:id', auth, courseController.updateCourse);
// Delete course (instructor/admin only)
router.delete('/:id', auth, courseController.deleteCourse);

module.exports = router; 