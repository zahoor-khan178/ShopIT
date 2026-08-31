import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        require: [true, "please enter your name"],
        maxLength: [50, "your name can not exceed 50 characters"]
    },

    email: {
        type: String,
        require: [true, "please enter your email"],
        unique: true
    },

    password: {
        type: String,
        require: [true, "please enter your password"],
        minLength: [6, "your password must be longer then 6 characters"],
        select: false
    },

    avatar: {
        public_id: {
            type: String,
            default: "default_id",
        },
        url: {
            type: String,
            default: "/images/default_avatar.jpg",
        },
    },

    role: {
        type: String,
        default: "user",
    },

    // --- ADDED FOR EMAIL VERIFICATION ---
    isVerified: {
        type: Boolean,
        default: false, // User remains unverified until they click the link
    },
    verificationToken: String,
    verificationTokenExpire: Date,
    // ------------------------------------

    resetPasswordToken: String,
    resetPasswordExpired: Date,

},
    { timestamps: true } //When you enable timestamps: true:
// createdAt: Set automatically to the current timestamp when the document is first created (User.create() or user.save()).
//updatedAt: Set automatically to the current timestamp whenever the document is modified and saved (user.save(), findByIdAndUpdate(), etc.).
);

// encrypting password before saving user
userSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }
    this.password = await bcrypt.hash(this.password, 10);
});

// return jwt token
userSchema.methods.getJwtToken = function () {
    return jwt.sign({ id: this._id }, process.env.JWT_KEY, {
        expiresIn: process.env.JWT_EXPIRES_TIME
    })
};

// compare passwords
userSchema.methods.comparepasswords = async function (enterdpassword) {
    return await bcrypt.compare(enterdpassword, this.password)
}

// generate password reset token
userSchema.methods.getresetPasswordToken = function () {
    // create token
    const resetToken = crypto.randomBytes(20).toString('hex');

    // hash and set to reset password field
    this.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");

    // set token expire time
    this.resetPasswordExpired = Date.now() + 30 * 60 * 1000;

    return resetToken;
}

// --- ADDED: Generate email verification token ---
userSchema.methods.getVerificationToken = function () {
    // 1. Generate a raw, unique random token string
    const rawVerificationToken = crypto.randomBytes(20).toString('hex');

    // 2. Hash the token and store it securely in the database
    this.verificationToken = crypto.createHash("sha256").update(rawVerificationToken).digest("hex");

    // 3. Set token validation lifespan (e.g., expires in 24 hours)
    this.verificationTokenExpire = Date.now() + 24 * 60 * 60 * 1000;

    // 4. Return the raw unhashed token (this goes into the email URL link)
    return rawVerificationToken;
}

export default mongoose.model('User', userSchema);