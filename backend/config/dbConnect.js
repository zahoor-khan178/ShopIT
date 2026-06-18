import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: "backend/config/config.env" });

// Create a global cache to reuse the connection pool across serverless invocations
let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

export const connectDatabase = async () => {
    // 1. If we already have a live, cached connection, reuse it immediately!
    if (cached.conn) {
        return cached.conn;
    }

    // 2. Determine the correct URI string dynamically
    let DB_URI = "";
    const currentEnv = (process.env.NODE_ENV || 'DEVELOPMENT').trim().toUpperCase();

    if (currentEnv === 'DEVELOPMENT') {
        DB_URI = process.env.DB_LOCAL_URI;
    } else if (currentEnv === 'PRODUCTION') {
        DB_URI = process.env.DB_URI || process.env.MONGODB_URI;
    }

    if (!DB_URI) {
        DB_URI = process.env.DB_URI || process.env.MONGODB_URI || process.env.DB_LOCAL_URI;
    }

    if (!DB_URI) {
        console.error("ERROR: Database URI is not defined in environment variables.");
        return;
    }

    // 3. If a connection process isn't already active, start one
    if (!cached.promise) {
        const opts = {
            bufferCommands: false, // Prevents Mongoose from holding onto queries indefinitely when disconnected
        };

        console.log("Initializing brand new database connection pool...");
        cached.promise = mongoose.connect(DB_URI, opts).then((mongooseInstance) => {
            console.log(`MongoDB Database connected successfully with HOST: ${mongooseInstance.connection.host}`);
            return mongooseInstance;
        });
    }

    // 4. Await the database handshake completely before letting Express execute queries
    try {
        cached.conn = await cached.promise;
    } catch (err) {
        cached.promise = null; // Reset cache on failure so next request can retry fresh
        console.error(`Database connection error: ${err.message}`);
        throw err;
    }

    return cached.conn;
};