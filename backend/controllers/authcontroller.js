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
    
    if (!name) {
        return next(new Errorhandler("please enter name", 400));
    }
    if (!email) {
        return next(new Errorhandler("please enter email ", 400));
    }
    if (!password) {
        return next(new Errorhandler("please enter password", 400));
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
        return next(new Errorhandler("Email is already registered", 400));
    }

    // Create user document instance (will default to isVerified: false)
    const user = new User({
        name,
        email,
        password,
    });

    // Generate Verification Token from model method
    const verificationToken = user.getVerificationToken();
    await user.save();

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
        await user.save();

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
        verificationTokenExpire: { $gt: Date.now() },
    });

    if (!user) {
        return next(new Errorhandler("Verification link is invalid or has expired.", 400));
    }

    // Mark user status as active and wipe temporary token blocks
    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpire = undefined;
    await user.save();

    // Authenticate and issue HTTP-only cookies instantly upon redirection
    sendtoken(user, 200, res);
});

// @desc    Login user with verification gate
// @route   POST /api/v1/login
export const loginUser = catchAsyncError(async (req, res, next) => {
    const { email, password } = req.body;

    if (!email) {
        return next(new Errorhandler("please enter email ", 400));
    }
    if (!password) {
        return next(new Errorhandler("please enter password", 400));
    }

    // find user in the database
    const existinguser = await User.findOne({ email }).select("+password");

    if (!existinguser) {
        return next(new Errorhandler("invalid email or password", 401));
    }

    // if password is correct
    const ispasswordmatched = await existinguser.comparepasswords(password);
    if (!ispasswordmatched) {
        return next(new Errorhandler("invalid email or password", 401));
    }

    // --- SECURITY GATE: Verify email must be validated before allowing portal entry ---
    if (!existinguser.isVerified) {
        return next(new Errorhandler("Your email address is not verified yet. Please check your inbox for the activation link.", 403));
    }

    sendtoken(existinguser, 200, res);
});

// logout user
export const logoutUser = catchAsyncError(async (req, res, next) => {
    res.cookie("token", null, {
        expires: new Date(Date.now()),
        httpOnly: true
    })

    res.status(200).json({
        message: "logged out"
    })
});

// upload user avatar     path=/api/v1/me/upload_avatar
export const uploadAvatar = catchAsyncError(async (req, res, next) => {
    const avatarResponse = await upload_file(req.body.avatar, "ShopIT/avatar");

    // remove previous avatar
    if (req?.user?.avatar?.url) {
        await delete_file(req?.user?.avatar?.public_id);
    }
    const user = await User.findByIdAndUpdate(req?.user?._id, {
        avatar: avatarResponse
    })

    res.status(200).json({
        user
    });
});

// forgot password => /api/v1/password/forgot
export const forgotPassword = catchAsyncError(async (req, res, next) => {
    // find user in the database
    const existinguser = await User.findOne({ email: req.body.email });

    if (!existinguser) {
        return next(new Errorhandler("user not found with this email", 404));
    }

    // get reset password token 
    const resetToken = existinguser.getresetPasswordToken()
    await existinguser.save();

    // reset password url
    const reseturl = `${process.env.FRONTEND_URL}/password/reset/${resetToken}`
    const message = emailTemplate(existinguser?.name, reseturl, resetToken)

    try {
        await sendEmail({
            email: existinguser.email,
            subject: "Itshop password recovery",
            message,
        });

        res.status(200).json({
            message: `Email sent to: ${existinguser.email}`,
        })

    } catch (err) {
        existinguser.resetPasswordToken = undefined;
        existinguser.resetPasswordExpired = undefined;
        await existinguser.save();
        return next(new Errorhandler(err?.message, 500));
    }
});

// reset password => /api/v1/password/reset/:token
export const resetPassword = catchAsyncError(async (req, res, next) => {
    // hash the url token
    const resetPasswordToken = crypto.createHash("sha256").update(req.params.token).digest("hex");
    const user = await User.findOne({
        resetPasswordToken,
        resetPasswordExpired: { $gt: Date.now() },
    });

    if (!user) {
        return next(new Errorhandler("password reset token is invalid or has been expired", 400));
    }

    if (req.body.password !== req.body.confirmPassword) {
        return next(new Errorhandler("passwords does not match", 400));
    }

    // set new password
    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpired = undefined;

    await user.save();
    res.status(200).json({
        success: true,
        message: "Password reset successful",
    });
});

// Get use profile => /api/v1/me
export const getUserProfile = catchAsyncError(async (req, res, next) => {
    const user = await User.findById(req?.user?._id);
    res.status(200).json({
        user,
    })
});

// update password => /api/v1/password/update
export const updatePassword = catchAsyncError(async (req, res, next) => {
    const user = await User.findById(req?.user?._id).select("+password");

    // check the previous user password
    const ispasswordmatched = await user.comparepasswords(req.body.oldPassword);
    if (!ispasswordmatched) {
        return next(new Errorhandler("old password is incorrect", 400));
    }

    user.password = req.body.password;
    await user.save(); // Added await keyword to safely resolve execution
    res.status(200).json({
        success: true,
    })
});

// update user profile => /api/v1/me/update/profile
export const updateProfile = catchAsyncError(async (req, res, next) => {
    const newUserData = {
        name: req.body.name,
        email: req.body.email
    };

    const user = await User.findByIdAndUpdate(req.user._id, newUserData, { new: true });

    res.status(200).json({
        user
    })
});

// get all users - admin => /api/v1/admin/users
export const getAllUsers = catchAsyncError(async (req, res, next) => {
    const resperpage = 8;

    const apifilter = new apiFilter(User, req.query).search().filters();
    const filteredUsersCount = await apifilter.query.clone().countDocuments();
    apifilter.pagination(resperpage);

    const users = await apifilter.query.clone();

    if (!users) {
        return next(new Errorhandler("Users directory not found", 404));
    }

    res.status(200).json({
        resperpage,
        filteredUsersCount,
        users
    });
});

// get user details - admin => /api/v1/admin/users/:id
export const getUserDetails = catchAsyncError(async (req, res, next) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        return next(new Errorhandler(`user not found with id: ${req.params.id}`, 404))
    }

    res.status(200).json({
        user
    })
});

// update user details - admin route => /api/v1/me/update/user/:id
export const updateUser = catchAsyncError(async (req, res, next) => {
    const newUserData = {
        name: req.body.name,
        email: req.body.email,
        role: req.body.role
    };

    const user = await User.findByIdAndUpdate(req.params.id, newUserData, { new: true });

    res.status(200).json({
        user
    })
});

// delete user - admin route => /api/v1/admin/users/:id
export const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found with this ID" });
        }

        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({ message: "You cannot delete your own account" });
        }

        if (user.avatar && user.avatar.public_id) {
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
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
};