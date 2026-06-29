

import Contact from "../models/contact.js";
import catchAsyncError from "../middlewares/catchAsyncError.js";
import ErrorHandler from "../utils/errorhandler.js";

export const createContact = catchAsyncError(async(req,res,next)=>{

    const {name,email,subject,message}=req.body;

    if(!name || !email || !subject || !message){
        return next(new ErrorHandler("Please fill all fields",400));
    }

    const contact=await Contact.create({
        name,
        email,
        subject,
        message
    });

    res.status(201).json({
        success:true,
        contact
    });

});


export const getAllContacts=catchAsyncError(async(req,res)=>{

    const contacts=await Contact.find().sort({
        createdAt:-1
    });

    res.status(200).json({
        success:true,
        contacts
    });

});






export const deleteContact=catchAsyncError(async(req,res,next)=>{

    const contact=await Contact.findById(req.params.id);

    if(!contact){

        return next(new ErrorHandler("Message not found",404));

    }

    await contact.deleteOne();

    res.status(200).json({

        success:true

    });

});








export const markAsRead=catchAsyncError(async(req,res)=>{

    const contact=await Contact.findByIdAndUpdate(

        req.params.id,

        {
            status:"Read"
        },

        {
            new:true
        }

    );

    res.status(200).json({

        success:true,
        contact

    });

});