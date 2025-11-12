// routes/user.js

const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Import User model
const jwt = require('jsonwebtoken');

// Registration Route - POST /api/register
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  // Create a new user
  const newUser = new User({ name, email, password });
  await newUser.save();

  // Generate a JWT token for the new user
  const token = jwt.sign({ userId: newUser._id }, 'your_secret_key', { expiresIn: '1h' });

  res.status(201).json({ message: 'User registered successfully', token });
});

module.exports = router;  // Export the route
// const express = require('express');
// const router = express.Router();

// // Example registration route
// router.post('/register', (req, res) => {
//   const { name, email, password } = req.body;
//   // Your registration logic here
//   res.status(200).send({
//     message: "User registered successfully",
//   });
// });

// module.exports = router;
