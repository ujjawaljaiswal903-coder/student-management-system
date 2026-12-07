import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import studentRoutes from './routes/students.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    message: 'Welcome to the Student Management System API',
    endpoints: '/api/students'
  });
});

app.use('/api/students', studentRoutes);

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

// Central error handler: validation and duplicate-key errors become helpful responses.
app.use((error, _req, res, _next) => {
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern ?? {})[0] ?? 'field';
    return res.status(409).json({ message: `${field} already exists` });
  }
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: error.message });
  }
  console.error(error);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    app.listen(port, () => console.log(`API running at http://localhost:${port}`));
  } catch (error) {
    console.error('Could not connect to MongoDB:', error.message);
    process.exit(1);
  }
}

startServer();
