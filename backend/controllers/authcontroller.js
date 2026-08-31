import catchAsyncError from "../middlewares/catchAsyncError.js";
import User from "../models/user.js";
import Errorhandler from "../utils/errorhandler.js";
import sendtoken from "../utils/sendtoken.js";
import sendEmail from "../utils/sendEmail.js";
import { emailTemplate } from "../utils/emailTemplate.js";
import crypto from 'crypto';
import { delete_file, upload_file } from "../utils/cloudinary.js";
import apiFilter from "../utils/apiFilter.js";

// @desc    Register user (Inactive) & Send Verification Link
// @route   POST /api/v1/register
export const registerUser = catchAsyncError(async (req, res, next) => {
    const { name, email, password } = req.body;
    
    if (!name || !email || !password) {
        return next(new Errorhandler("Please fill in all required fields (name, email, password)", 400));
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
        return next(new Errorhandler("Email is already registered", 400));
    }

    // Create user document instance (will default to isVerified: false)
    const user = new User({ name, email, password });

    // Generate Verification Token from model method
    const verificationToken = user.getVerificationToken();
    await user.save({ validateBeforeSave: false });

    // Construct activation link pointing directly to React Frontend
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email/${verificationToken}`;
    
    const htmlMessage = `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2>Welcome to ShopIT, ${user.name}!</h2>
            <p>Thank you for signing up. Please click the button below to verify your email address and activate your account:</p>
            <a href="${verificationUrl}" target="_blank" style="display: inline-block; padding: 10px 20px; background-color: #fa5252; color: #fff; text-decoration: none; border-radius: 5px; margin: 15px 0;">Activate Account</a>
            <p>If the button doesn't work, copy and paste this link into your browser:</p>
            <p><a href="${verificationUrl}">${verificationUrl}</a></p>
            <hr style="border: none; border-top: 1px solid #eee;" />
            <p style="font-size: 12px; color: #777;">This link is valid for 24 hours. If you did not register for this account, please ignore this email.</p>
        </div>
    `;

    try {
        await sendEmail({
            email: user.email,
            subject: "ShopIT Account Activation",
            message: `Welcome to ShopIT! Please activate your account by visiting: ${verificationUrl}`,
            html: htmlMessage
        });

        res.status(201).json({
            success: true,
            message: `Verification link sent successfully to: ${user.email}`,
        });

    } catch (err) {
        // Clear tokens if email dispatch completely fails
        user.verificationToken = undefined;
        user.verificationTokenExpire = undefined;
        await user.save({ validateBeforeSave: false });

        return next(new Errorhandler(`Email could not be sent: ${err.message}`, 500));
    }
});

// @desc    Verify verification token & Activate user profile
// @route   GET /api/v1/verify-email/:token
export const verifyEmail = catchAsyncError(async (req, res, next) => {
    // Hash URL token to compare with database token structure
    const verificationToken = crypto.createHash("sha256").update(req.params.token).digest("hex");

    const user = await User.findOne({
        verificationToken,
        verificationTokenExpire: { $gt: Date.now() },  //$gt: Date.now() ensures the stored expiration time is still 
        // in the future relative to the exact moment this database query executes.
    });

    if (!user) {
        return next(new Errorhandler("Verification link is invalid or has expired.", 400));
    }

    // Mark user status as active and wipe temporary token blocks
    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpire = undefined;
    await user.save({ validateBeforeSave: false });

    // Authenticate and issue HTTP-only cookies instantly upon redirection
    sendtoken(user, 200, res);
});

// @desc    Login user with verification gate
// @route   POST /api/v1/login
export const loginUser = catchAsyncError(async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new Errorhandler("Please enter both email and password", 400));
    }

    // Find user in the database and explicitly fetch password field
    const existinguser = await User.findOne({ email }).select("+password");

    if (!existinguser) {
        return next(new Errorhandler("Invalid email or password", 401));
    }

    // Verify password match
    const ispasswordmatched = await existinguser.comparepasswords(password);
    if (!ispasswordmatched) {
        return next(new Errorhandler("Invalid email or password", 401));
    }

    // --- SECURITY GATE: Verify email must be validated before allowing portal entry ---
    if (!existinguser.isVerified) {
        return next(new Errorhandler("Your email address is not verified yet. Please check your inbox for the activation link.", 403));
    }

    sendtoken(existinguser, 200, res);
});

// @desc    Logout User & clear cookie
// @route   GET /api/v1/logout
export const logoutUser = catchAsyncError(async (req, res, next) => {
    res.cookie("token", null, {
        expires: new Date(Date.now()), // Forces immediate expiration
        httpOnly: true,                // Matches production security posture
        path: '/',                     // Ensures alignment with root path mapping
        sameSite: "none",              // 💡 CRITICAL: Must be explicitly declared for cross-domain cleanup
        secure: true                   // 💡 CRITICAL: Required for sameSite: "none" to pass browser checks
    });

    res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
});

// @desc    Upload or change user avatar
// @route   PUT /api/v1/me/upload_avatar
export const uploadAvatar = catchAsyncError(async (req, res, next) => {
    if (!req.body.avatar) {
        return next(new Errorhandler("Please provide an image file to upload", 400));
    }

    const avatarResponse = await upload_file(req.body.avatar, "ShopIT/avatar");

    // Remove previous non-default avatar if it exists
    if (req?.user?.avatar?.url && !req.user.avatar.public_id.includes("default_avatar")) {
        await delete_file(req?.user?.avatar?.public_id);
    }

    const user = await User.findByIdAndUpdate(req?.user?._id, {
        avatar: avatarResponse
    }, { new: true });

    res.status(200).json({
        success: true,
        user
    });
});

// @desc    Forgot Password initialization
// @route   POST /api/v1/password/forgot
export const forgotPassword = catchAsyncError(async (req, res, next) => {
    const existinguser = await User.findOne({ email: req.body.email });

    if (!existinguser) {
        return next(new Errorhandler("User not found with this email", 404));
    }

    // Get reset password token 
    const resetToken = existinguser.getresetPasswordToken();
    await existinguser.save({ validateBeforeSave: false });

    // Reset password URL
    const reseturl = `${process.env.FRONTEND_URL}/password/reset/${resetToken}`;
    const htmlMessage = emailTemplate(existinguser?.name, reseturl, resetToken);

    try {
        await sendEmail({
            email: existinguser.email,
            subject: "ShopIT Password Recovery",
            message: `Hello ${existinguser.name}, you requested a password recovery link. Please go here to reset your credentials: ${reseturl}`,
            html: htmlMessage
        });

        res.status(200).json({
            success: true,
            message: `Email sent to: ${existinguser.email}`,
        });

    } catch (err) {
        // Safe database clear if email fails
        existinguser.resetPasswordToken = undefined;
        existinguser.resetPasswordExpire = undefined; // Note: Ensure this matches your unified schema attribute
        
        await existinguser.save({ validateBeforeSave: false });
        return next(new Errorhandler(`Email could not be sent: ${err?.message}`, 500));
    }
});

// @desc    Reset password using valid token
// @route   PUT /api/v1/password/reset/:token
export const resetPassword = catchAsyncError(async (req, res, next) => {

    // 💡 NEW: Guard against resetting via token if an active session is running
    if (req.cookies?.token || req.headers.authorization) {
        return next(new Errorhandler("You are already logged in. Please change your password from your profile settings.", 400));
    }
    const resetPasswordToken = crypto.createHash("sha256").update(req.params.token).digest("hex");
    
    // Target the exact schema field matching your model configuration
    const user = await User.findOne({
        resetPasswordToken,
        resetPasswordExpired: { $gt: Date.now() }
    });

    if (!user) {
        return next(new Errorhandler("Password reset token is invalid or has expired", 400));
    }

    if (req.body.password !== req.body.confirmPassword) {
        return next(new Errorhandler("Passwords do not match", 400));
    }

    // Set new password (the pre-save hook on the model will handle hashing)
    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpired = undefined; // Matches your schema completely now!

    await user.save();

    res.status(200).json({
        success: true,
        message: "Password reset successful",
    });
});

// @desc    Get logged in user profile
// @route   GET /api/v1/me
export const getUserProfile = catchAsyncError(async (req, res, next) => {
    const user = await User.findById(req?.user?._id).lean();
    res.status(200).json({
        success: true,
        user,
    });
});

// @desc    Update password inside profile settings
// @route   PUT /api/v1/password/update
export const updatePassword = catchAsyncError(async (req, res, next) => {
    const user = await User.findById(req?.user?._id).select("+password");

    const ispasswordmatched = await user.comparepasswords(req.body.oldPassword);
    if (!ispasswordmatched) {
        return next(new Errorhandler("Old password is incorrect", 400));
    }

    user.password = req.body.password;
    await user.save(); 

    res.status(200).json({
        success: true,
    });
});

// @desc    Update basic user profile details
// @route   PUT /api/v1/me/update/profile
export const updateProfile = catchAsyncError(async (req, res, next) => {
    const newUserData = {
        name: req.body.name,
        email: req.body.email
    };

    const user = await User.findByIdAndUpdate(req.user._id, newUserData, { 
        new: true,
        runValidators: true 
    });

    res.status(200).json({
        success: true,
        user
    });
});

// @desc    Get all users - Admin
// @route   GET /api/v1/admin/users
export const getAllUsers = catchAsyncError(async (req, res, next) => {
    const resperpage = 8;

    const apifilter = new apiFilter(User, req.query).search().filters();
    const filteredUsersCount = await apifilter.query.clone().countDocuments();
    apifilter.pagination(resperpage);

    // Using lean execution for analytical/directory listings optimization
    const users = await apifilter.query.clone().lean();// return plain javascript object instead of mongoose document

    if (!users) {
        return next(new Errorhandler("Users directory not found", 404));
    }

    res.status(200).json({
        success: true,
        resperpage,
        filteredUsersCount,
        users
    });
});

// @desc    Get detailed user information - Admin
// @route   GET /api/v1/admin/users/:id
export const getUserDetails = catchAsyncError(async (req, res, next) => {
    const user = await User.findById(req.params.id).lean();

    if (!user) {
        return next(new Errorhandler(`User not found with id: ${req.params.id}`, 404));
    }

    res.status(200).json({
        success: true,
        user
    });
});

// @desc    Update user details - Admin
// @route   PUT /api/v1/admin/users/:id
export const updateUser = catchAsyncError(async (req, res, next) => {
    const newUserData = {
        name: req.body.name,
        email: req.body.email,
        role: req.body.role
    };

    const user = await User.findByIdAndUpdate(req.params.id, newUserData, { 
        new: true,
        runValidators: true // By default, Mongoose does not run schema validation rules 
                            // when executing update queries like findByIdAndUpdate(), updateOne(), or updateMany().
                           //  Setting runValidators: true explicitly tells Mongoose to execute
                           //  all the validation checks defined in your schema before applying the update to the database.
    });

    res.status(200).json({
        success: true,
        user
    });
});

// @desc    Delete user record & associated assets - Admin
// @route   DELETE /api/v1/admin/users/:id
export const deleteUser = catchAsyncError(async (req, res, next) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        return next(new Errorhandler("User not found with this ID", 404));
    }

    if (user._id.toString() === req.user._id.toString()) {
        return next(new Errorhandler("You cannot delete your own account", 400));
    }

    // Safely remove asset holdings from Cloudinary
    if (user.avatar?.public_id) {
        const isDefaultAvatar = user.avatar.public_id.includes("default_avatar");
        if (!isDefaultAvatar) {
            await delete_file(user.avatar.public_id);
        }
    }

    await user.deleteOne();

    res.status(200).json({
        success: true,
        message: "User and associated cloud avatar deleted successfully",
    });
});