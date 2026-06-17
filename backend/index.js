import express from 'express';
import dotenv from 'dotenv';
dotenv.config({ path: "backend/config/config.env" });
import cookieParser from 'cookie-parser';
import { connectDatabase } from './config/dbConnect.js';
import errormiddleware from './middlewares/errormiddleware.js';
import cors from 'cors';

import path from "path";
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Handling uncaught exceptions
process.on("uncaughtException", (err) => {
  console.log(`Uncaught Exception Error: ${err}`);
  if (process.env.NODE_ENV !== "PRODUCTION") {
    process.exit(1);
  }
});

const app = express();
app.use(cookieParser());
app.use(
  "/api/v1/payment/webhook",
  express.raw({ type: "application/json" })
);

app.use(express.json({
  limit: "10mb",
  verify: (req, res, buf) => {
    req.rawBody = buf;
  }
}));

app.use(express.urlencoded({
  extended: true
}));

// Bulletproof CORS Configuration for Express v5
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5173"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin) || (process.env.FRONTEND_URL && origin === process.env.FRONTEND_URL)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'), false);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "Accept"],
  preflightContinue: false, // Let the cors package fully absorb and handle the OPTIONS preflight
  optionsSuccessStatus: 204  // Provide a clean return status for older browsers
}));



const port = process.env.PORT || 4000;

import products from './routes/products.js';
import AauthRoutes from './routes/Auth.js';
import OrderRoutes from './routes/order.js';
import paymentRoutes from './routes/payment.js';

// Root route health check
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: "ITShop Backend Server is running successfully!"
  });
});


app.use(async (req, res, next) => {
  try {
    await connectDatabase(); // Intercepts requests and ensures the database is ready
    next();
  } catch (error) {
    next(error);
  }
});

app.use('/api/v1', products);
app.use('/api/v1', AauthRoutes);
app.use('/api/v1', OrderRoutes);
app.use('/api/v1', paymentRoutes);

// Alternative Express v5 approach (Zero path strings)
if (process.env.NODE_ENV === "PRODUCTION") {
  app.use(express.static(path.join(__dirname, "../frontend/build")));

  // This fallback triggers for any request that falls through your defined API routes
  app.use((req, res) => {
    res.sendFile(
      path.resolve(__dirname, "../frontend/build/index.html")
    );
  });
}

app.use(errormiddleware);

// Only listen continuously if we are running locally in development mode
const server = app.listen(port, () => {
  console.log(`app is running on port ${port} in ${process.env.NODE_ENV} mode`);
});

// Handle unhandled promise rejections safely for serverless environments
process.on("unhandledRejection", (err) => {
  console.log(`Unhandled Rejection Error: ${err}`);
  // If we are on Vercel, we log the error instead of shutting down the pipeline container
  if (process.env.NODE_ENV !== "PRODUCTION" && server) {
    server.close(() => {
      process.exit(1);
    });
  }
});

export default app;