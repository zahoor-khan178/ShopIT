import express from "express";

import {

createContact,
getAllContacts,
deleteContact,
markAsRead

} from "../controllers/contactcontroller.js";

const router=express.Router();

router.post("/contact",createContact);

router.get("/admin/contact",getAllContacts);

router.delete("/admin/contact/:id",deleteContact);

router.put("/admin/contact/:id",markAsRead);

export default router;