
// check if the user is authenticated or not

import catchAsyncError from "./catchAsyncError.js";
import Errorhandler from "../utils/errorhandler.js";
import User from '../models/user.js';
import jwt from 'jsonwebtoken'


export const isAuthenticatedUser=catchAsyncError(async (req, res, next)=>{

    const {token}=req.cookies;
    console.log("token:",token);
    if(!token)
        {
            return next(new Errorhandler("Login first to access this resource",401));
        }
        
    const decoded=jwt.verify(token, process.env.JWT_KEY);
    req.user=await User.findById(decoded.id);
    next();

});

// Authorize user roles

export const AuthorizeRoles=(...roles)=>{

    return (req, res, next)=>{


        if(!roles.includes(req.user.role))
        {
    
            return next(new Errorhandler(`Role {${req.user.role}} is not allowed to access this resource`,403));
        }

        next();
    }


}