import mongoose from "mongoose";

// ===============================
// Global cache for Vercel serverless
// ===============================
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

// ===============================
// DB Connection Function
// ===============================
export const connectDatabase = async () => {
  // 1. If already connected → reuse it
  if (cached.conn) {
    return cached.conn;
  }

  // 2. Get correct MongoDB URI (clean + safe)
  const DB_URI =
    process.env.MONGODB_URI ||
    process.env.DB_URI ||
    process.env.DB_LOCAL_URI;

  if (!DB_URI) {
    throw new Error(
      "❌ MongoDB URI is missing. Check environment variables."
    );
  }

  // 3. If connection not started yet → create promise
  if (!cached.promise) {
    console.log("🔄 Connecting to MongoDB...");

    cached.promise = mongoose.connect(DB_URI).then((mongooseInstance) => {
      console.log(
        `✅ MongoDB Connected: ${mongooseInstance.connection.host}`
      );
      return mongooseInstance;
    });
  }

  // 4. Wait for connection to complete
  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null; // reset on failure
    console.error("❌ MongoDB connection error:", error.message);
    throw error;
  }

  return cached.conn;
};