const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// API endpoints
app.use(express.json());

// Mock user database
const users = [
  { email: 'test@example.com', password: 'Test@1234', name: 'John Doe' }
];

let loginAttempts = {};

// Login endpoint
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  // Track login attempts
  if (!loginAttempts[email]) {
    loginAttempts[email] = 0;
  }
  
  // Check if account is locked
  if (loginAttempts[email] >= 5) {
    return res.status(423).json({ 
      success: false, 
      message: 'Account locked. Too many failed attempts.' 
    });
  }
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    loginAttempts[email] = 0; // Reset on successful login
    res.json({ 
      success: true, 
      message: 'Login successful',
      user: { name: user.name, email: user.email }
    });
  } else {
    loginAttempts[email]++;
    const attemptsLeft = 5 - loginAttempts[email];
    res.status(401).json({ 
      success: false, 
      message: `Invalid email or password. ${attemptsLeft} attempts remaining.`
    });
  }
});

// Register endpoint
app.post('/api/register', (req, res) => {
  const { fullName, email, password, phone } = req.body;
  
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email already registered' 
    });
  }
  
  users.push({ email, password, name: fullName, phone });
  res.json({ 
    success: true, 
    message: 'Registration successful' 
  });
});

// Password reset endpoint
app.post('/api/reset-password', (req, res) => {
  const { email } = req.body;
  res.json({ 
    success: true, 
    message: 'Reset link sent to your email' 
  });
});

// Serve index.html for all routes (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🍔 Food Ordering Demo App running at http://localhost:${PORT}`);
  console.log(`\nTest Credentials:`);
  console.log(`  Email: test@example.com`);
  console.log(`  Password: Test@1234`);
});
