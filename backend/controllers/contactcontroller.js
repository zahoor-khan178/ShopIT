import Contact from "../models/contact.js";
import catchAsyncError from "../middlewares/catchAsyncError.js";
import ErrorHandler from "../utils/errorhandler.js";
import apiFilter from "../utils/apiFilter.js";


// =======================
// Create Contact
// =======================

export const createContact = catchAsyncError(async (req, res, next) => {

    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
        return next(new ErrorHandler("Please fill all fields", 400));
    }

    const contact = await Contact.create({
        name,
        email,
        subject,
        message,
    });

    res.status(201).json({
        success: true,
        contact,
    });

});


// =======================
// Get All Contacts
// =======================

export const getAllContacts = catchAsyncError(async (req, res) => {

    const resperpage =8;

    const contactsCount = await Contact.countDocuments();

    const apiFeatures = new apiFilter(
        Contact.find().sort({ createdAt: -1 }),
        req.query
    )
        .searchContact()
        .pagination(resperpage);

    const contacts = await apiFeatures.query;

    // Count after search (before pagination)
    const keyword = req.query.keyword
        ? {
              $or: [
                  {
                      name: {
                          $regex: req.query.keyword,
                          $options: "i",
                      },
                  },
                  {
                      email: {
                          $regex: req.query.keyword,
                          $options: "i",
                      },
                  },
                  {
                      subject: {
                          $regex: req.query.keyword,
                          $options: "i",
                      },
                  },
              ],
          }
        : {};

    const filteredContactsCount = await Contact.countDocuments(keyword);

    res.status(200).json({
        success: true,
        contacts,
        contactsCount,
        filteredContactsCount,
        resperpage,
    });

});


// =======================
// Get Single Contact
// =======================

export const getSingleContact = catchAsyncError(async (req, res, next) => {

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        return next(new ErrorHandler("Message not found", 404));
    }

    res.status(200).json({
        success: true,
        contact,
    });

});


// =======================
// Mark As Read
// =======================

export const markAsRead = catchAsyncError(async (req, res, next) => {

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        return next(new ErrorHandler("Message not found", 404));
    }

    contact.status = "Read";

    await contact.save();

    res.status(200).json({
        success: true,
        contact,
    });

});


// =======================
// Delete Contact
// =======================

export const deleteContact = catchAsyncError(async (req, res, next) => {

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        return next(new ErrorHandler("Message not found", 404));
    }

    await contact.deleteOne();

    res.status(200).json({
        success: true,
        message: "Message deleted successfully",
    });

});