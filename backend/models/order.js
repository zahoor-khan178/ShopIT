
import mongoose from "mongoose";

const orderSchem = new mongoose.Schema({

    shipingInfor: {

        address: {
            type: String,
            required: true,
        },
        city: {
            type: String,
            required: true,
        },
        phoneNO: {
            type: String,
            required: true,
        },
        zipCode: {
            type: String,
            required: true,
        },
        country: {
            type: String,
            required: true,
        }

    },

    user: {

        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"

    },

    orderItems: [

        {
            name: {

                type: String,
                required: true
            },
            quantity: {

                type: Number,
                required: true
            },
            image: {

                type: String,
                required: true
            },
            price: {

                type: String,
                required: true
            },

            product: {

                type: mongoose.Schema.Types.ObjectId,
                required: true,
                ref: "Product"

            },
        }
    ]

});