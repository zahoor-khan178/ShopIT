
import BrowsingHistory from "../models/BrowsingHistory.js";

export const addBrowsingHistory = async (req, res) => {

    try {

        const { productId } = req.body;

        const browsing = await BrowsingHistory.create({

            user: req.user._id,

            product: productId

        });

        res.status(201).json({

            success: true,

            browsing

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};