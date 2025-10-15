const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Atlas connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://your-username:your-password@your-cluster.mongodb.net/students?retryWrites=true&w=majority';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch(err => console.error('MongoDB connection error:', err));

// Student Schema
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  course: { type: String, required: true }
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Student API Server is running' });
});

// POST /api/students - Add new student
app.post('/api/students', async (req, res) => {
  try {
    const { name, email, course } = req.body;
    
    // Validation
    if (!name || !email || !course) {
      return res.status(400).json({ message: 'Name, email, and course are required' });
    }
    
    // Create new student
    const student = new Student({ name, email, course });
    await student.save();
    
    res.status(201).json({ 
      message: 'Student added successfully', 
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        course: student.course
      }
    });
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'Email already exists' });
    } else {
      console.error('Error adding student:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
});

// GET /api/students - Get all students
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
