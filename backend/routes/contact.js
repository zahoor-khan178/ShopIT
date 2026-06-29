import express from "express";

import {
    createContact,
    getAllContacts,
    getSingleContact,
    deleteContact,
    markAsRead,
} from "../controllers/contactcontroller.js";

import {
    isAuthenticatedUser,
    AuthorizeRoles,
} from "../middlewares/auth.js";

const router = express.Router();


// Customer
router.post("/contact", createContact);


// Admin
router.get(
    "/admin/contacts",
    isAuthenticatedUser,
    AuthorizeRoles("admin"),
    getAllContacts
);

router.get(
    "/admin/contact/:id",
    isAuthenticatedUser,
    AuthorizeRoles("admin"),
    getSingleContact
);

router.put(
    "/admin/contact/:id",
    isAuthenticatedUser,
    AuthorizeRoles("admin"),
    markAsRead
);

router.delete(
    "/admin/contact/:id",
    isAuthenticatedUser,
    AuthorizeRoles("admin"),
    deleteContact
);

export default router;