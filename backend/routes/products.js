
 import express from 'express';
 import {isAuthenticatedUser,AuthorizeRoles} from '../middlewares/auth.js'
 const router=express.Router();

 import { getproducts, getproduct, updateproduct, newProduct, 
    deleteproduct,createProductReview, getAllReviews, deleteReview, 
    canUserReview,
    getAdminProducts,
    uploadProductImages,
    deleteProductImage} from '../controllers/productcontroller.js';

 router.route("/products").get(isAuthenticatedUser, getproducts);

 router.route("/products/:id").get(isAuthenticatedUser, getproduct);

 router.route("/admin/products")
 .post(isAuthenticatedUser ,AuthorizeRoles("admin"),newProduct)
 .get(isAuthenticatedUser ,AuthorizeRoles("admin"),getAdminProducts);

 router.route("/admin/products/:id/upload_images")
 .put(isAuthenticatedUser ,AuthorizeRoles("admin"),uploadProductImages);

 router.route("/admin/products/:id/delete_image")
 .put(isAuthenticatedUser ,AuthorizeRoles("admin"),deleteProductImage);

 router.route("/admin/products/:id").put(isAuthenticatedUser ,AuthorizeRoles("admin"),updateproduct);

 router.route("/admin/products/:id").delete(isAuthenticatedUser ,AuthorizeRoles("admin"),deleteproduct);

 router.route("/reviews").put(isAuthenticatedUser ,createProductReview)
 .get(isAuthenticatedUser ,getAllReviews);

 router.route("/admin/reviews").delete(isAuthenticatedUser ,AuthorizeRoles("admin"),deleteReview);
 
 router.route("/can_review").get(isAuthenticatedUser,canUserReview);

 export default router;