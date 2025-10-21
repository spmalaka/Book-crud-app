import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/database.js';
import bookRoutes from './routes/bookRoutes.js';
import authRoutes from './routes/authRoutes.js'; 
import { seedAdminUser } from './utils/seedAdmin.js';
import loanRoutes from './routes/loanRoutes.js'; 


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const corsOptions = {
  origin: [
    'https://book-crud-frontend.onrender.com',
    'http://localhost:5173',
    'https://book-crud-app-kh6u.onrender.com'
  ],
  credentials: true
};


// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser(process.env.SESSION_SECRET || 'change-me'));


// Routes
app.use('/api/books', bookRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/loans', loanRoutes);

// Root route 
app.get('/', (req, res) => {
  res.json({ 
    message: 'Book CRUD API is running!',
    endpoints: {
      books: '/api/books',
      health: '/api/health'
    },
    timestamp: new Date().toISOString()
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running!' });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// 404 handler


connectDB().then(async() => {
  
  await seedAdminUser();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});