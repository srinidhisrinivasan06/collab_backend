import express from 'express';
import cors from 'cors';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Simple test route
app.get('/', (req, res) => {
  res.json({ message: 'SyncSpace Server is running!' });
});

// Simple auth routes (no database)
let users = [];

app.post('/api/auth/signup', (req, res) => {
  const { email, password, role } = req.body;
  
  // Check if user exists
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'User already exists' });
  }
  
  // Create user
  const user = {
    id: Date.now().toString(),
    email,
    password,
    role: role || 'student'
  };
  
  users.push(user);
  
  res.status(201).json({
    message: 'User created successfully',
    token: 'test-token-' + user.id,
    user: {
      id: user.id,
      email: user.email,
      role: user.role
    }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }
  
  res.json({
    message: 'Login successful',
    token: 'test-token-' + user.id,
    user: {
      id: user.id,
      email: user.email,
      role: user.role
    }
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Simple server running on port ${PORT}`);
  console.log('No database needed - using memory storage');
});