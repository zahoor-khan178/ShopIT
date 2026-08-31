
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({

    name: {

        type: String,
        required: [true, "please enter product name"],
        maxLength: [200, "product name cannot exceed 200 characters"]
    },


    price: {

        type: Number,
        required: [true, "please enter product price"],
        maxLength: [5, "product price cannot exceed 5 digits"]
    },

    description: {

        type: String,
        required: [true, "please enter product description"],

    },


    ratings: {

        type: Number,
        default: 0
    },

    images: [

        {

            public_id: {

                type: String,
                required: true
            },

            url: {
                type: String,
                required: true

            }
        }
    ],

category: {
    type: String,
    required: [true, "Please enter product category"],
    enum: {
        values: [
            "Electronics",
            "Cameras",
            "Laptops",
            "Accessories",
            "Headphones",
            "Food",
            "Books",
            "Sports",
            "Outdoor",
            "Home",

            "Mobiles",
            "Networking",
            "Gaming",
            "Wearables",
            "Smart Home",
            "Home Appliances",
            "Fashion",
            "Tablets",
            "Computer Components",
            "Personal Care"
        ],
        message: "please select correct category"
    }
},


    /* =======================================================
       ADDED FIELD TO CHOOSE EITHER LATEST OR TRENDING
       ======================================================= */
    typeTag: {
        type: String,
        required: [true, "Please select product type tag"],
        enum: {
            values: ["Latest", "Trending"],
            message: "Product type tag must be either 'Latest' or 'Trending'"
        },
        default: "Latest"
    },


    seller: {

        type: String,
        required: [true, "please enter product seller"],
    },
    stock: {

        type: String,
        required: [true, "please enter product stock"],
    },

    numOfReviews: {

        type: Number,
        default: 0
    },

    reviews: [

        {

            user: {

                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true
            },

            ratings: {

                type: Number,
                required: true
            },

            comment: {
                type: String,
                required: true
            }
        }
    ],

    user: {

        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },


},
    { timestamps: true });


export default mongoose.model("Product", productSchema);