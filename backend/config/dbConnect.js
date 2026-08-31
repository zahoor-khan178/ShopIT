import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: "backend/config/config.env" });

// Global cache to reuse the connection pool across Vercel serverless invocations
let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

export const connectDatabase = async () => {
    // 1. Reuse existing connection pool instantly if active
    if (cached.conn) {
        return cached.conn;
    }

    // 2. Strictly enforce Cloud Production Database URIs
    const DB_URI = process.env.DB_URI || process.env.MONGODB_URI;

    if (!DB_URI) {
        console.error("PRODUCTION ERROR: Live database connection string (DB_URI) is not defined.");
        throw new Error("Database URI missing from Environment Variables.");
    }

    // 3. Initiate the connection pool without query buffering (Required for Serverless)
    if (!cached.promise) {
        const opts = {
            bufferCommands: false, 
        };

        console.log("Initializing production database connection pool...");
        cached.promise = mongoose.connect(DB_URI, opts).then((mongooseInstance) => {
            console.log(`Production Database connected successfully`);
            return mongooseInstance;
        });
    }

    // 4. Await connection handshake before allowing Express queries to run
    try {
        cached.conn = await cached.promise;
    } catch (err) {
        cached.promise = null; // Reset cache on failure so next execution can retry fresh
        console.error(`Database connection error: ${err.message}`);
        throw err;
    }

    return cached.conn;
};


//This database module implements a serverless-optimized Mongoose 
// connection pattern that eliminates cold-start overhead and connection 
// limit crashes by caching active MongoDB connection pools in Node's global
//  execution context across cloud function invocations. By disabling Mongoose 
// command buffering (bufferCommands: false), it prevents queries from hanging 
// silently if the database is unreachable, while enforcing fallback handling to 
// reset cached connection promises if a network drop occurs. Ultimately, it ensures 
// fast, reliable response times for Express route execution by reusing an established 
// database socket whenever 
// possible instead of initiating a costly new handshake for every incoming request.