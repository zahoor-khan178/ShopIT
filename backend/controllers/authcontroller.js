
import catchAsyncError from "../middlewares/catchAsyncError.js";
import User from "../models/user.js";
import Errorhandler from "../utils/errorhandler.js";
import sendtoken from "../utils/sendtoken.js";
import sendEmail from "../utils/sendEmail.js";
import { emailTemplate } from "../utils/emailTemplate.js";
import crypto from 'crypto';
import { delete_file, upload_file } from "../utils/cloudinary.js";
import apiFilter from "../utils/apiFilter.js";
// register user => /api/v1/register

export const registerUser = catchAsyncError(async (req, res, next) => {

    const { name, email, password } = req.body;
    if (!name) {
        return next(new Errorhandler("please enter name", 400));
    }
    if ( !email ) {
        return next(new Errorhandler("please enter email ", 400));
    }
    if ( !password) {
        return next(new Errorhandler("please enter  password", 400));
    }
    const user = await User.create({

        name,
        email,
        password,
    });

    sendtoken(user, 201, res);

});





// login user => /api/v1/login

export const loginUser = catchAsyncError(async (req, res, next) => {

    const { email, password } = req.body;


    if (!email ) {
        return next(new Errorhandler("please enter email ", 400));
    }
    if (!password) {
        return next(new Errorhandler("please enter  password", 400));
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

const avatarResponse= await upload_file(req.body.avatar, "ShopIT/avatar");

// remove previous avatar

if(req?.user?.avatar?.url)
{
    await delete_file(req?.user?.avatar?.public_id);
}
const user= await User.findByIdAndUpdate(req?.user?._id,{

    avatar:avatarResponse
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
    user.save();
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

    // 1. Pass User model and request query attributes to apiFilter utilities
    const apifilter = new apiFilter(User, req.query).search().filters();

    // 2. Count matching instances before slicing arrays for pagination
    const filteredUsersCount = await apifilter.query.clone().countDocuments();

    // 3. Offset user profiles using target range indices
    apifilter.pagination(resperpage);

    const users = await apifilter.query.clone();

    if (!users) {
        return next(new Errorhandler("Users directory not found", 404));
    }

    // 4. Expose layout structural props downstream matching pagination properties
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

        // 1. Safety Guard: Prevent an admin from accidentally deleting their own active profile
        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({ message: "You cannot delete your own account" });
        }

        // 2. Clear Avatar File from Cloudinary
        // Assumes your model maps properties to: user.avatar = { public_id: "...", url: "..." }
        if (user.avatar && user.avatar.public_id) {
            
            // Check against placeholder terms to avoid breaking default configurations
            const isDefaultAvatar = user.avatar.public_id.includes("default_avatar");
            
            if (!isDefaultAvatar) {
                // Execute your custom utility deletion handler passing down the absolute public_id string
                const cloudDeleted = await delete_file(user.avatar.public_id);
                
                if (!cloudDeleted) {
                    console.log(`Cloudinary warning: Asset with public_id ${user.avatar.public_id} failed to delete or was not found.`);
                }
            }
        }

        // 3. Delete user document from MongoDB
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