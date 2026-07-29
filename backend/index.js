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

// Load environment variables locally (fails silently on production where Vercel injects process.env directly)
if (process.env.NODE_ENV !== 'production') {
  dotenv.config({ path: "backend/config/config.env" });
}

// ========================
// Handle Uncaught Exceptions
// ========================
process.on("uncaughtException", (err) => {
  console.error(`Uncaught Exception Error: ${err.message}`);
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
// RECOMMENDATION ENGINE PROXY ROUTES (NO DB NEEDED)
// Place these BEFORE the DB guard so DB issues don't crash ML proxies
// ========================================================

// 1. Health check proxy
app.get('/api/v1/recommendations/health', async (req, res, next) => {
  try {
    const rawUrl = process.env.RECOMMENDATION_API_URL || 'https://recommendationsystem-production-2749.up.railway.app';
    const baseUrl = rawUrl.trim().replace(/\/+$/, "");
    const response = await fetch(`${baseUrl}/health`);
    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    next(error);
  }
});

// 2. Fetch recommendations proxy
app.post('/api/v1/recommendations', async (req, res) => {
  try {
    const rawUrl = process.env.RECOMMENDATION_API_URL || 'https://recommendationsystem-production-2749.up.railway.app';
    const baseUrl = rawUrl.trim().replace(/\/+$/, ""); 
    const targetUrl = `${baseUrl}/api/recommend`;

    const payload = req.body && Object.keys(req.body).length > 0 ? req.body : {};

    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      const data = await response.json();
      return res.status(response.status).json(data);
    } else {
      const errorText = await response.text();
      console.error("Railway Service returned Non-JSON:", errorText);
      return res.status(502).json({
        success: false,
        message: "Recommendation service returned invalid response format",
        details: errorText.slice(0, 200)
      });
    }

  } catch (error) {
    console.error("Failed inside /api/v1/recommendations route:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Proxy Server Error"
    });
  }
});

// ========================================================
// GLOBAL SERVERLESS DATABASE CONNECTION GUARD
// Runs only for application routes that actually need MongoDB
// ========================================================
app.use('/api/v1', async (req, res, next) => {
  try {
    await connectDatabase();
    next();
  } catch (error) {
    console.error("Database connection guard failed:", error.message);
    next(error);
  }
});

// ========================
// Application Routes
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
// Boot listener (Local fallback)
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