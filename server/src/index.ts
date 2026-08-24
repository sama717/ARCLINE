import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 5050;

app.use(cors());
app.use(express.json());

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post('/api/login', (req: Request, res: Response) => {
  const { email, password } = req.body;

  // Server-side validation
  const isValidEmail = typeof email === 'string' && email.trim() !== '' && emailRegex.test(email);
  const isValidPassword = typeof password === 'string' && password.trim() !== '';

  if (!isValidEmail || !isValidPassword) {
    return res.status(401).json({ message: 'Incorrect email or password.' });
  }

  // Placeholder for actual authentication logic
  // For now, we just return a generic error to follow the requirement of never indicating which field was wrong
  // but in a real app we'd check the database here.
  // To simulate a successful login for testing purposes later, we could add a dummy check.
  if (email === 'test@example.com' && password === 'password123') {
    return res.status(200).json({ message: 'Login successful' });
  }

  return res.status(401).json({ message: 'Incorrect email or password.' });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

export default app;
