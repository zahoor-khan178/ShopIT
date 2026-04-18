
import mongoose from "mongoose";
import products from "./data.js";
import Product from "../models/product.js"; 

 const seedproducts=async(req,res)=>{

    try{

        await mongoose.connect("mongodb://localhost:27017/itshop");
        Product.deleteMany();
        console.log("all products are deleted");
        Product.insertMany(products);
         console.log("products are added");
        

    }
    catch(error){

        console.log(error.message);
        process.exit();

    }
};

seedproducts();