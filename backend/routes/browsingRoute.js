
import express from "express";

import {

    addBrowsingHistory

} from "../controllers/browsingController.js";

import {
    isAuthenticatedUser
} from "../middlewares/auth.js";

const router = express.Router();

router.post(

    "/browsing",

    isAuthenticatedUser,

    addBrowsingHistory

);

export default router;