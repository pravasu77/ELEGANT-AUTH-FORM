const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic routes
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // TODO: Implement actual authentication logic
  // This is a mock response for testing
  if (email && password) {
    res.json({
      success: true,
      token: 'mock-jwt-token',
      user: {
        email,
        name: 'Test User'
      }
    });
  } else {
    res.status(400).json({
      success: false,
      message: 'Email and password are required'
    });
  }
});

app.post('/api/auth/register', (req, res) => {
  const { email, password, name } = req.body;
  
  // TODO: Implement actual registration logic
  // This is a mock response for testing
  if (email && password && name) {
    res.json({
      success: true,
      message: 'Registration successful',
      user: {
        email,
        name
      }
    });
  } else {
    res.status(400).json({
      success: false,
      message: 'Email, password, and name are required'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});