

 import express from 'express';
 import {isAuthenticatedUser,AuthorizeRoles} from '../middlewares/auth.js';
import { 
       registerUser,loginUser,logoutUser,forgotPassword,resetPassword, 
          getUserProfile,updatePassword, updateProfile,getAllUsers,
           getUserDetails,updateUser, deleteUser, uploadAvatar,
           verifyEmail
        } from '../controllers/authcontroller.js';
        
 const router=express.Router();
 
 router.route("/register").post(registerUser);
 router.route('/verify-email/:token').get(verifyEmail);
 router.route("/login").post(loginUser);
 router.route("/logout").post(logoutUser);
 router.route("/password/forgot").post(forgotPassword);
 router.route("/password/reset/:token").put(resetPassword);
 router.route("/me").get(isAuthenticatedUser,getUserProfile);
 router.route("/me/update/profile").put(isAuthenticatedUser,updateProfile);
 router.route("/me/upload_avatar").put(isAuthenticatedUser,uploadAvatar);
 router.route("/password/update").put(isAuthenticatedUser,updatePassword);
 router.route("/admin/users").get(isAuthenticatedUser,AuthorizeRoles("admin"),getAllUsers);
 router.route("/admin/users/:id").get(isAuthenticatedUser,AuthorizeRoles("admin"),getUserDetails)
 .put(isAuthenticatedUser,AuthorizeRoles("admin"),updateUser)
 .delete(isAuthenticatedUser,AuthorizeRoles("admin"),deleteUser);
 

 export default router; 