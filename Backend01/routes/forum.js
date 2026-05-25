const express = require('express');
const router = express.Router();
const forumController = require('../controllers/forumController');
const auth = require('../middleware/authMiddleware');

// Create thread
router.post('/', auth, forumController.createThread);
// List threads
router.get('/', forumController.getThreads);
// Get thread by id
router.get('/:id', forumController.getThreadById);
// Reply to thread
router.post('/:id/replies', auth, forumController.replyToThread);

module.exports = router; 