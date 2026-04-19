// ================================================
// Backend Container - server.js
// Node.js + Express API Server
// Receives form submissions and stores them
// ================================================

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// ------------------------------------------------
// Connect to MongoDB container
// "mongodb" is the container name from docker-compose
// ------------------------------------------------
mongoose.connect('mongodb://mongodb:27017/feedbackdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB successfully!'))
.catch(err => console.log('MongoDB connection error:', err));

// ------------------------------------------------
// Schema - defines structure of feedback data
// ------------------------------------------------
const feedbackSchema = new mongoose.Schema({
  studentName:  { type: String, required: true },
  emailId:      { type: String, required: true },
  mobileNum:    { type: String, required: true },
  department:   { type: String, required: true },
  gender:       { type: String, required: true },
  feedback:     { type: String, required: true },
  submittedAt:  { type: Date, default: Date.now }
});

const Feedback = mongoose.model('Feedback', feedbackSchema);

// ------------------------------------------------
// Routes
// ------------------------------------------------

// Health check route - tells Jenkins container is alive
app.get('/health', (req, res) => {
  res.json({ status: 'Backend is running!', port: PORT });
});

// GET all feedbacks
app.get('/feedbacks', async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ submittedAt: -1 });
    res.json({ success: true, count: feedbacks.length, data: feedbacks });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST - submit new feedback
app.post('/submit', async (req, res) => {
  try {
    const newFeedback = new Feedback(req.body);
    await newFeedback.save();
    res.json({ success: true, message: 'Feedback saved to database!' });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
