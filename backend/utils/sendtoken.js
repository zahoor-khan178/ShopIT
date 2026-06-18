// sendToken.js

export default (user, statusCode, res) => {
    // 1. Create JWT token
    const token = user.getJwtToken();
    console.log("getJwtToken:", token);

    // 2. Safely normalize checking for production (handles uppercase, lowercase, and Vercel environments)
    const currentEnv = (process.env.NODE_ENV || "").trim().toLowerCase();
    const isProduction = currentEnv === "production" || process.env.VERCEL === "1";

    const options = {
        expires: new Date(
            Date.now() + (process.env.COOKIE_EXPIRES_TIME || 7) * 24 * 60 * 60 * 1000
        ),
        httpOnly: true, // Prevents client-side JS from reading the cookie
        path: '/',
        // CRITICAL FOR CROSS-DOMAIN DEPLOYMENT:
        sameSite: isProduction ? "none" : "lax",   // "none" allows cross-site cookie sharing
        secure: isProduction ? true : false        // "secure" is required by browsers if sameSite is "none"
    };

    // 3. Send response with cookie
    res.status(statusCode).cookie("token", token, options).json({
        success: true,
        token,
        user,
    });
};