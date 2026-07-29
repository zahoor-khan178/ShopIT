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
import contactRoutes from "./routes/contact.js";
import browsingRoutes from "./routes/browsingRoute.js";

// Load environment variables
dotenv.config({ path: "backend/config/config.env" });

// ========================
// Handle Uncaught Exceptions
// ========================
process.on("uncaughtException", (err) => {
  console.error(`Uncaught Exception Error: ${err.message}`);
  // In production hosting (like Vercel functions), we avoid process.exit to prevent crashing the serverless container worker
});

// ========================
// Initialize Express App
// ========================
const app = express();

// ========================
// Global Middlewares
// ========================
app.use(cookieParser());

// Stripe Webhook Parser
app.use(
  "/api/v1/payment/webhook",
  express.raw({ type: "application/json" })
);

// Body Parsers
app.use(express.json({
  limit: "10mb",
  verify: (req, res, buf) => { req.rawBody = buf; }
}));
app.use(express.urlencoded({ extended: true }));

// Production CORS Alignment
const allowedOrigins = [
  process.env.FRONTEND_URL,
  'https://shopit-frontend-taupe.vercel.app',
  'http://localhost:3000',
  'http://localhost:5173'
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Base Health Check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ITShop Production Backend Server is active!",
  });
});

// ========================================================
// GLOBAL SERVERLESS DATABASE CONNECTION GUARD (ENTIRE APP)
// ========================================================
app.use('/api/v1', async (req, res, next) => {
  try {
    // Intercepts every API request and forces the environment to wait for the handshake
    await connectDatabase();
    next(); // Connection confirmed or loaded instantly from cache, move to routers safely
  } catch (error) {
    // Forwards database connectivity faults seamlessly to the error middleware
    next(error);
  }
});

// ========================================================
// RECOMMENDATION ENGINE PROXY ROUTES (RAILWAY ML SERVICE)
// ========================================================

// 1. Health check proxy
app.get('/api/v1/recommendations/health', async (req, res, next) => {
  try {
    const railwayUrl = process.env.RECOMMENDATION_API_URL || 'https://recommendationsystem-production-2749.up.railway.app';
    const response = await fetch(`${railwayUrl}/health`);
    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    next(error);
  }
});

// 2. Fetch recommendations proxy
app.post('/api/v1/recommendations', async (req, res, next) => {
  try {
    const railwayUrl = process.env.RECOMMENDATION_API_URL || 'https://recommendationsystem-production-2749.up.railway.app';
    
    const response = await fetch(`${railwayUrl}/api/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error) {
    console.error("Error communicating with Railway Recommendation Service:", error.message);
    next(error);
  }
});

// ========================
// Application Route Routing
// ========================
app.use('/api/v1', products);
app.use('/api/v1', AauthRoutes);
app.use('/api/v1', OrderRoutes);
app.use('/api/v1', paymentRoutes);
app.use("/api/v1", contactRoutes);
app.use("/api/v1", browsingRoutes);

// ========================
// Error Middleware Pipeline
// ========================
app.use(errormiddleware);

// ========================
// Boot listener (Local/Vercel backup port)
// ========================
const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`App is serving production routes on port ${port}`);
});

// ========================
// Handle Unhandled Rejections
// ========================
process.on("unhandledRejection", (err) => {
  console.error(`Unhandled Rejection Error: ${err.message}`);
});

export default app;