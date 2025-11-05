// Core modules
import express from 'express';
import dotenv from 'dotenv';
import colors from 'colors';

// Database configuration
import connectDB from './config/db.js';

// google admin sdk
import admin from 'firebase-admin';
import serviceAccount from './config/serviceAccountKey.json' with { type: "json" };

// Initialize Firebase Admin SDK

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

console.log(`Firebase Admin SDK Initialized`.bgYellow.white);

// Middleware
import morgan from 'morgan';
import cors from 'cors';

// Routes
import authRoutes from './routes/authRoute.js';
import summaryRoutes from './routes/summaryRoutes.js';

// Recommendation routes
import recommendationRoutes from './routes/recommendationRoutes.js';

// Configure environment variables
dotenv.config();

// Initialize express app
const app = express();

// Connect to database
connectDB();

// Middleware setup
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/ai-sum', summaryRoutes);
app.use('/api/recommendations', recommendationRoutes);

// Default route
app.get('/', (req, res) => {
  res.send('WELCOME TO BACKEND OF BOOK RECOMMENDATION');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} `.bgMagenta.white);
});
