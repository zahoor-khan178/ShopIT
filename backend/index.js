import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import { connectDatabase } from './config/dbConnect.js';
import errormiddleware from './middlewares/errormiddleware.js';

import products from './routes/products.js';
import AauthRoutes from './routes/Auth.js';
import OrderRoutes from './routes/order.js';
import paymentRoutes from './routes/payment.js';

// Load local environment variables only during development
if (process.env.NODE_ENV !== 'PRODUCTION') {
  dotenv.config({ path: 'backend/config/config.env' });
}

// ========================
// Handle Uncaught Exceptions
// ========================
process.on('uncaughtException', (err) => {
  console.error(`Uncaught Exception: ${err.message}`);
});

// ========================
// Connect Database
// ========================
connectDatabase().catch((err) => {
  console.error(`Database connection failed: ${err.message}`);
});

// ========================
// Initialize Express
// ========================
const app = express();

// ========================
// Middleware
// ========================
app.use(cookieParser());

// Stripe Webhook Route
app.use(
  '/api/v1/payment/webhook',
  express.raw({ type: 'application/json' })
);

// JSON Parser
app.use(
  express.json({
    limit: '10mb',
    verify: (req, res, buf) => {
      req.rawBody = buf;
    },
  })
);

// URL Encoded Parser
app.use(
  express.urlencoded({
    extended: true,
  })
);

// ========================
// CORS Configuration
// ========================
app.use(
  cors({
    origin: (origin, callback) => {
      const allowedOrigins = [
        process.env.FRONTEND_URL,
        'http://localhost:3000',
      ].filter(Boolean);

      // Allow Postman/server-to-server requests
      if (!origin) {
        return callback(null, true);
      }

      // Allow localhost and production frontend
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      // Allow Vercel preview deployments
      if (origin.endsWith('.vercel.app')) {
        return callback(null, true);
      }

      console.log(`Blocked Origin: ${origin}`);
      return callback(new Error('Not allowed by CORS'));
    },

    credentials: true,

    methods: [
      'GET',
      'POST',
      'PUT',
      'PATCH',
      'DELETE',
      'OPTIONS',
    ],

    allowedHeaders: [
      'Content-Type',
      'Authorization',
    ],
  })
);

// ========================
// Health Check Route
// ========================
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ITShop Backend Server is running successfully!',
  });
});

// ========================
// API Routes
// ========================
app.use('/api/v1', products);
app.use('/api/v1', AauthRoutes);
app.use('/api/v1', OrderRoutes);
app.use('/api/v1', paymentRoutes);

// ========================
// Error Middleware
// ========================
app.use(errormiddleware);

// ========================
// Handle Unhandled Rejections
// ========================
process.on('unhandledRejection', (err) => {
  console.error(`Unhandled Rejection: ${err.message}`);
});

// ========================
// Export App For Vercel
// ========================
export default app;