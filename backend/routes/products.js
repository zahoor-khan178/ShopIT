import express from 'express';
import { isAuthenticatedUser, AuthorizeRoles } from '../middlewares/auth.js'
const router = express.Router();

import { 
   getproducts, 
   getTrendingProducts, // IMPORTED THE NEW TRENDING CONTROLLER METHOD
   getproduct, 
   updateproduct, 
   newProduct, 
   deleteproduct,
   createProductReview, 
   getAllReviews, 
   deleteReview, 
   canUserReview,
   getAdminProducts,
   uploadProductImages,
   deleteProductImage
} from '../controllers/productcontroller.js';

// PUBLIC / USER ROUTES
router.route("/products").get(isAuthenticatedUser, getproducts);

// ADDED: Route to fetch synchronized trending items with page pagination support
router.route("/trending").get(isAuthenticatedUser, getTrendingProducts);

router.route("/products/:id").get(isAuthenticatedUser, getproduct);

router.route("/reviews").put(isAuthenticatedUser, createProductReview)
   .get(isAuthenticatedUser, getAllReviews);

router.route("/can_review").get(isAuthenticatedUser, canUserReview);


// ADMIN ROUTES
router.route("/admin/products")
   .post(isAuthenticatedUser, AuthorizeRoles("admin"), newProduct)
   .get(isAuthenticatedUser, AuthorizeRoles("admin"), getAdminProducts);

router.route("/admin/products/:id/upload_images")
   .put(isAuthenticatedUser, AuthorizeRoles("admin"), uploadProductImages);

router.route("/admin/products/:id/delete_image")
   .put(isAuthenticatedUser, AuthorizeRoles("admin"), deleteProductImage);

router.route("/admin/products/:id").put(isAuthenticatedUser, AuthorizeRoles("admin"), updateproduct);

router.route("/admin/products/:id").delete(isAuthenticatedUser, AuthorizeRoles("admin"), deleteproduct);

router.route("/admin/reviews").delete(isAuthenticatedUser, AuthorizeRoles("admin"), deleteReview);

export default router;