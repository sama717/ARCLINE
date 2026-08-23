import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Arcline API is running' });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  // Mock authentication logic
  if (email && password) {
    res.json({
      status: 'success',
      message: 'Login successful',
      user: {
        email,
        name: email.split('@')[0],
      },
      token: 'mock-jwt-token',
    });
  } else {
    res.status(400).json({
      status: 'error',
      message: 'Email and password are required',
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
