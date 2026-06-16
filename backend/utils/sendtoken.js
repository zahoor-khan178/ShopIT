// import User from "../models/user.js";

export default (user, statusCode, res) => {
    // 1. Create JWT token
    const token = user.getJwtToken();
    console.log("getJwtToken:", token);

    // 2. Options for cookie
    const isProduction = process.env.NODE_ENV === "PRODUCTION" || process.env.NODE_ENV === "production";

    const options = {
        expires: new Date(
            Date.now() + process.env.COOKIE_EXPIRES_TIME * 24 * 60 * 60 * 1000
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