import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

import { connectDatabase } from "./config/dbConnect.js";
import errormiddleware from "./middlewares/errormiddleware.js";

import products from "./routes/products.js";
import authRoutes from "./routes/Auth.js";
import orderRoutes from "./routes/order.js";
import paymentRoutes from "./routes/payment.js";

// ========================
// ENV
// ========================
if (process.env.NODE_ENV !== "production") {
  dotenv.config({ path: "backend/config/config.env" });
}

// ========================
// CREATE APP
// ========================
const app = express();

// ========================
// CORS
// ========================
app.use(
  cors({
    origin: (origin, callback) => {
      const allowed = [
        process.env.FRONTEND_URL,
        "http://localhost:3000",
      ].filter(Boolean);

      if (!origin) return callback(null, true);

      if (allowed.includes(origin)) return callback(null, true);

      if (origin && origin.endsWith(".vercel.app")) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

// ========================
// MIDDLEWARES
// ========================
app.use(cookieParser());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Stripe webhook raw body
app.use(
  "/api/v1/payment/webhook",
  express.raw({ type: "application/json" })
);

// ========================
// DB CONNECTION MIDDLEWARE (CRITICAL FIX)
// ========================
app.use(async (req, res, next) => {
  try {
    await connectDatabase(); // 🔥 ensures DB ready before any route
    next();
  } catch (err) {
    console.error("DB Error:", err.message);
    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// ========================
// ROUTES
// ========================
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Backend running 🚀",
  });
});

app.use("/api/v1", products);
app.use("/api/v1", authRoutes);
app.use("/api/v1", orderRoutes);
app.use("/api/v1", paymentRoutes);

// ========================
// ERROR HANDLER
// ========================
app.use(errormiddleware);

// ========================
// GLOBAL ERROR HANDLERS
// ========================
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err.message);
});

process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err.message);
});

// ========================
// EXPORT FOR VERCEL
// ========================
export default app;