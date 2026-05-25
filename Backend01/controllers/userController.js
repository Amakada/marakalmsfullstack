const User = require('../models/User');
const Course = require('../models/Course');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getAllUsers = async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !=='instructor') {
    return res.status(403).json({ message: 'Access denied' });
  }
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getInstructorCourses = async (req, res) => {
  if (req.user.role !== 'instructor') {
    return res.status(403).json({ message: 'Access denied' });
  }
  try {
    const courses = await Course.find({ instructor: req.user.id });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Add user (admin only)
exports.addUser = async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists' });
    const bcrypt = require('bcryptjs');
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    user = new User({ name, email, password: hashedPassword, role });
    await user.save();
    res.status(201).json({ message: 'User created', user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Enroll in a course
exports.enrollInCourse = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const courseId = req.body.courseId;
    if (!user.enrolledCourses.includes(courseId)) {
      user.enrolledCourses.push(courseId);
      user.courseProgress.push({ course: courseId, progress: 0, contents: [], quizzes: [] });
      await user.save();
    }
    res.json({ message: 'Enrolled successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get enrolled courses
exports.getEnrolledCourses = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('enrolledCourses');
    console.log(user.enrolledCourses);    
    res.json(user.enrolledCourses);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get course progress
exports.getCourseProgress = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const courseId = req.params.courseId;
    const progress = user.courseProgress.find(cp => cp.course.toString() === courseId);
    res.json(progress || {});
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Update student photo
exports.updatePhoto = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.photo = req.body.photo; // expects a URL
    await user.save();
    res.json({ message: 'Photo updated', photo: user.photo });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}; 