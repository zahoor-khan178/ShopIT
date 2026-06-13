
 import express from 'express';
 import {isAuthenticatedUser,AuthorizeRoles} from '../middlewares/auth.js';
import { newOrder,getOrderDetails,myOrders, allOrders, updateOrder,deleteOrder, getSales} from '../controllers/ordercontroller.js';
 const router=express.Router();

 router.route("/order/new").post(isAuthenticatedUser,newOrder);
 router.route("/order/:id").get(isAuthenticatedUser,getOrderDetails);
 router.route("/me/order").get(isAuthenticatedUser,myOrders);
 router.route("/admin/order").get(isAuthenticatedUser,AuthorizeRoles("admin"),allOrders);
 router.route("/admin/get_sales").get(isAuthenticatedUser,AuthorizeRoles("admin"),getSales);
 router.route("/admin/update/:id").put(isAuthenticatedUser,AuthorizeRoles("admin"),updateOrder);
 router.route("/admin/delete/:id").delete(isAuthenticatedUser,AuthorizeRoles("admin"),deleteOrder);

 export default router;