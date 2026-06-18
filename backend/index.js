import express from 'express';
import dotenv from 'dotenv';
dotenv.config({ path: "backend/config/config.env" });

import cookieParser from 'cookie-parser';
import cors from 'cors';

import { connectDatabase } from './config/dbConnect.js';
import errormiddleware from './middlewares/errormiddleware.js';

import products from './routes/products.js';
import AauthRoutes from './routes/Auth.js';
import OrderRoutes from './routes/order.js';
import paymentRoutes from './routes/payment.js';

// ========================
// Handle Uncaught Exceptions
// ========================
process.on("uncaughtException", (err) => {
  console.error(`Uncaught Exception Error: ${err.message}`);

  if (process.env.NODE_ENV !== "PRODUCTION") {
    process.exit(1);
  }
});

// ========================
// Initialize Express
// ========================
const app = express();

// ========================
// Middleware
// ========================
app.use(cookieParser());

// Stripe Webhook
app.use(
  "/api/v1/payment/webhook",
  express.raw({ type: "application/json" })
);

// JSON Parser
app.use(
  express.json({
    limit: "10mb",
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
app.use(cors({
  origin: [
    process.env.FRONTEND_URL,
    'http://localhost:3000'
  ].filter(Boolean),

  credentials: true,

  methods: [
    'GET',
    'POST',
    'PUT',
    'DELETE',
    'OPTIONS'
  ],

  allowedHeaders: [
    'Content-Type',
    'Authorization'
  ]
}));

// ========================
// Health Check
// ========================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ITShop Backend Server is running successfully!",
  });
});

// ========================
// Serverless Database Connection Guard
// ========================
app.use('/api/v1', async (req, res, next) => {
  try {
    // This awaits your cached connection pool before hitting any operational controller routes
    await connectDatabase();
    next();
  } catch (error) {
    next(error);
  }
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
// Start Server
// ========================
const port = process.env.PORT || 4000;

const server = app.listen(port, () => {
  console.log(
    `App is running on port ${port} in ${process.env.NODE_ENV} mode`
  );
});

// ========================
// Handle Unhandled Rejections
// ========================
process.on("unhandledRejection", (err) => {
  console.error(`Unhandled Rejection Error: ${err.message}`);

  if (process.env.NODE_ENV !== "PRODUCTION" && server) {
    server.close(() => {
      process.exit(1);
    });
  }
});

export default app;