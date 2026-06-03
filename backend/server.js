const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection (will work even without MongoDB - shows error but continues)
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/library_db')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('⚠️ MongoDB not connected, using memory storage:', err.message));

// ========== DATA STORAGE (in-memory fallback) ==========
let books = [];
let users = [];
let bookIdCounter = 1;
let userIdCounter = 1;

// ========== AUTH FUNCTIONS ==========
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', { expiresIn: '30d' });
};

// ========== API ROUTES ==========

// SIGNUP
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Check if user exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user
    const newUser = {
      _id: userIdCounter++,
      name,
      email,
      password: hashedPassword
    };
    users.push(newUser);
    
    // Generate token
    const token = generateToken(newUser._id);
    
    res.status(201).json({
      _id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      token
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// LOGIN
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    
    // Check password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    
    // Generate token
    const token = generateToken(user._id);
    
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// AUTH MIDDLEWARE
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// GET ALL BOOKS
app.get('/api/books', authMiddleware, (req, res) => {
  res.json({ books: books });
});

// GET SINGLE BOOK
app.get('/api/books/:id', authMiddleware, (req, res) => {
  const book = books.find(b => b._id == req.params.id);
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  res.json(book);
});

// CREATE BOOK
app.post('/api/books', authMiddleware, (req, res) => {
  try {
    const newBook = {
      _id: bookIdCounter++,
      ...req.body,
      addedBy: req.userId,
      createdAt: new Date()
    };
    books.push(newBook);
    res.status(201).json(newBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE BOOK
app.put('/api/books/:id', authMiddleware, (req, res) => {
  const index = books.findIndex(b => b._id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }
  books[index] = { ...books[index], ...req.body };
  res.json(books[index]);
});

// DELETE BOOK
app.delete('/api/books/:id', authMiddleware, (req, res) => {
  const index = books.findIndex(b => b._id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }
  books.splice(index, 1);
  res.json({ message: 'Book deleted successfully' });
});

// TEST ROUTE
app.get('/', (req, res) => {
  res.json({ 
    message: 'Library API is running!',
    booksCount: books.length,
    usersCount: users.length
  });
});

// START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 =====================================`);
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📚 Library Management System API Ready`);
  console.log(`=====================================\n`);
});