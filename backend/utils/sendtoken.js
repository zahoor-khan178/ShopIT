export default (user, statusCode, res) => {
    // 1. Create JWT token
    const token = user.getJwtToken();

    // 2. Hardcoded production cross-domain cookie settings
    const options = {
        expires: new Date(
            Date.now() + (process.env.COOKIE_EXPIRES_TIME || 7) * 24 * 60 * 60 * 1000
        ),
        httpOnly: true,       // Prevents client-side JS from reading the cookie
        path: '/',
        sameSite: "none",     // Mandatory for cross-site cookie sharing between Vercel domains
        secure: true          // Mandatory by browsers whenever sameSite is set to "none"
    };

    // 3. Send response with cookie
    res.status(statusCode).cookie("token", token, options).json({
        success: true,
        token,
        user,
    });
};