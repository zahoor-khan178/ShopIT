
import catchAsyncError from "../middlewares/catchAsyncError.js";
import User from "../models/user.js";
import Errorhandler from "../utils/errorhandler.js";
import sendtoken from "../utils/sendtoken.js";
import sendEmail from "../utils/sendEmail.js";
import { emailTemplate } from "../utils/emailTemplate.js";
import crypto from 'crypto';
// register user => /api/v1/register

export const registerUser = catchAsyncError(async (req, res, next) => {

    const { name, email, password } = req.body;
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


    if (!email || !password) {
        return next(new Errorhandler("please enter email and password", 400));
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

    const reseturl = `${process.env.FRONTEND_URL}/api/v1/password/reset/${resetToken}`
    const message = emailTemplate(existinguser?.name, reseturl,resetToken)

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
    sendtoken(user,200,res);

})