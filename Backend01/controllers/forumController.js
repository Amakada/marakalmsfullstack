const Forum = require('../models/Forum');

// Create a new thread
exports.createThread = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) return res.status(400).json({ message: 'Title and content are required.' });
    const thread = new Forum({
      title,
      content,
      author: req.user.id
    });
    await thread.save();
    res.status(201).json(thread);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get all threads
exports.getThreads = async (req, res) => {
  try {
    const threads = await Forum.find().populate('author', 'name email').sort({ createdAt: -1 });
    res.json(threads);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get a single thread by ID (with replies)
exports.getThreadById = async (req, res) => {
  try {
    const thread = await Forum.findById(req.params.id)
      .populate('author', 'name email')
      .populate('replies.author', 'name email');
    if (!thread) return res.status(404).json({ message: 'Thread not found' });
    res.json(thread);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Reply to a thread
exports.replyToThread = async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) return res.status(400).json({ message: 'Reply content is required.' });
    const thread = await Forum.findById(req.params.id);
    if (!thread) return res.status(404).json({ message: 'Thread not found' });
    thread.replies.push({ content, author: req.user.id });
    await thread.save();
    const updatedThread = await Forum.findById(req.params.id)
      .populate('author', 'name email')
      .populate('replies.author', 'name email');
    res.json(updatedThread);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}; 