
import catchAsyncError from "../middlewares/catchAsyncError.js";
import Errorhandler from "../utils/errorhandler.js";
import Order from "../models/order.js";
import Product from "../models/product.js";

// create new order => /api/v1/order/new

export const newOrder = catchAsyncError(async (req, res, next) => {


    if (!req.body) {
        return next(new Errorhandler("Request body is missing", 400));
    }

    const { shippingInfo, orderItems, paymentMethod, paymentInfo,
        itemsPrice, shippingAmount, taxAmount, totalAmount } = req.body;




    const order = await Order.create({

        shippingInfo, orderItems, paymentMethod, paymentInfo,
        itemsPrice, shippingAmount, taxAmount, totalAmount,
        user: req.user._id

    });

    res.status(200).json({
        order,
    })

});


// get order details => /api/v1/order/:id

export const getOrderDetails = catchAsyncError(async (req, res, next) => {

    const order = await Order.findById(req.params.id).populate("user", "name email");
    if (!order) {
        return next(new Errorhandler("order not found with this ID ", 404));
    }

    res.status(200).json({
        order,
    })

});


// get current user orders  => /api/v1/me/order

export const myOrders = catchAsyncError(async (req, res, next) => {



    const orders = await Order.find({ user: req.user._id });




    res.status(200).json({
        orders,
    })

});


// get get all orders  => /api/v1/admin/order

export const allOrders = catchAsyncError(async (req, res, next) => {

   const orders = await Order.find();


    res.status(200).json({
        orders,
    })

});




// update orders  => /api/v1/admin/update/:id

export const updateOrder = catchAsyncError(async (req, res, next) => {

    const order = await Order.findById(req.params.id);
    if (!order) {
        return next(new Errorhandler("order not found with this ID ", 404));
    }
    if (order.orderStatus === "Delivered") {
        return next(
            new Errorhandler(
                "This order has already been delivered",
                400
            )
        );
    }

for (const item of order.orderItems) {

    const product = await Product.findById(
        item.product.toString()
    );

    if (!product) {
        return next(
            new Errorhandler("Product not found", 404)
        );
    }

    product.stock -= item.quantity;

    await product.save({
        validateBeforeSave: false
    });
};

    order.orderStatus = req.body.status;
    order.deliveredAt = Date.now();

    await order.save();


    res.status(200).json({
        success: true,
    })

});




// delete order  => /api/v1/admin/delete/:id

export const deleteOrder = catchAsyncError(async (req, res, next) => {

    const order = await Order.findById(req.params.id);
    if (!order) {
        return next(new Errorhandler("order not found with this ID ", 404));
    }


    await order.deleteOne();

    res.status(200).json({
        success: true
    })

});
