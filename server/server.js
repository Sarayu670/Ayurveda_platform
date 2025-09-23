const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// User Schema
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'practitioner', 'patient'], default: 'patient' },
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Center Schema
const centerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  verified: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

const Center = mongoose.model('Center', centerSchema);

// Booking Schema
const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  treatment: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  requirements: { type: String },
  status: { type: String, enum: ['pending', 'confirmed', 'completed'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model('Booking', bookingSchema);

// Import new route handlers
const therapyNotesRouter = require('./routes/therapyNotes');
const chatbotRouter = require('./routes/chatbot');

// Use imported routes
app.use('/api/therapy-notes', therapyNotesRouter);
app.use('/api/chatbot', chatbotRouter);

// Auth Routes
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      email,
      password: hashedPassword,
      role,
      name: email.split('@')[0]
    });

    await user.save();
    
    const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET);
    
    res.json({
      success: true,
      user: { id: user._id, email: user.email, role: user.role, name: user.name },
      token
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    
    const user = await User.findOne({ email, role });
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET);
    
    res.json({
      success: true,
      user: { id: user._id, email: user.email, role: user.role, name: user.name },
      token
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Centers Route
app.get('/api/centers', async (req, res) => {
  try {
    const centers = await Center.find();
    res.json(centers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Bookings Route
app.post('/api/bookings', async (req, res) => {
  try {
    const { userId, treatment, date, time, requirements } = req.body;
    
    const booking = new Booking({
      userId,
      treatment,
      date,
      time,
      requirements
    });

    await booking.save();
    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Seed Centers Data
app.post('/api/seed-centers', async (req, res) => {
  try {
    const centers = [
      { name: 'Wellness Center Mumbai', location: 'Mumbai, Maharashtra', verified: true },
      { name: 'Ayurveda Healing Bangalore', location: 'Bangalore, Karnataka', verified: true },
      { name: 'Traditional Therapy Delhi', location: 'Delhi, NCR', verified: true },
      { name: 'Panchakarma Center Chennai', location: 'Chennai, Tamil Nadu', verified: true },
      { name: 'Holistic Health Pune', location: 'Pune, Maharashtra', verified: true },
      { name: 'Ayurvedic Wellness Kochi', location: 'Kochi, Kerala', verified: true }
    ];

    await Center.deleteMany({});
    await Center.insertMany(centers);
    res.json({ success: true, message: 'Centers seeded successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});