import mongoose from 'mongoose';
import dotenv from 'dotenv';

// 1. Fixed the typo from 'dotenve' to 'dotenv'
// 2. Vercel automatically injects environment variables globally, but 
//    this path ensures it still works locally for your setup.
dotenv.config({ path: "backend/config/config.env" });

export const connectDatabase = () => {
    let DB_URI = "";

    // Convert to uppercase to prevent case-matching issues (Vercel uses 'production')
    const currentEnv = (process.env.NODE_ENV || 'DEVELOPMENT').toUpperCase();

    if (currentEnv === 'DEVELOPMENT') {
        DB_URI = process.env.DB_LOCAL_URI;
    }
    
    if (currentEnv === 'PRODUCTION') {
        // Fall back to process.env.MONGODB_URI if DB_URI isn't spelled exactly this way on your dashboard
        DB_URI = process.env.DB_URI || process.env.MONGODB_URI;
    }

    // Safety fallback: If it's on production but somehow still blank, default to your primary online connection string
    if (!DB_URI) {
        DB_URI = process.env.DB_URI || process.env.MONGODB_URI || process.env.DB_LOCAL_URI;
    }

    if (!DB_URI) {
        console.error("ERROR: Database URI is not defined in environment variables.");
        return;
    }

    // Connect to the database
    mongoose.connect(DB_URI)
        .then((con) => {
            console.log(`MongoDB Database connected successfully with HOST: ${con.connection.host}`);
        })
        .catch((err) => {
            console.error(`Database connection error: ${err.message}`);
        });
};