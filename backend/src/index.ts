import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import promptRoutes from './routes/prompt.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/prompts', promptRoutes);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'PromptForge API is running' });
});

// Database connection
const connectDB = async () => {
  try {
    if (process.env.MONGODB_URI) {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');
    } else {
        console.warn('MONGODB_URI not found. Starting without database.');
    }
  } catch (error) {
    console.error('MongoDB Connection Error:', error);
    // Don't exit process, allow the app to run without DB for testing initially
  }
};

// Start server
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
