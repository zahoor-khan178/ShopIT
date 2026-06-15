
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
        return next(new Errorhandler("No Order found with this ID", 404));
    }

    if (order.orderStatus === "Delivered") {
        return next(new Errorhandler("You have already delivered this order", 400));
    }

    // 1. Update Inventory Stock when shipped
    if (req.body.status === "Shipped" && order.orderStatus === "Processing") {
        for (const item of order.orderItems) {
            const product = await Product.findById(item.product.toString());
            if (product) {
                product.stock = product.stock - item.quantity;
                await product.save({ validateBeforeSave: false });
            }
        }
    }

    // 2. Update Order Delivery Status
    if (req.body.status) {
        order.orderStatus = req.body.status;
    }

    // 3. Update Payment Status (Only if provided in req.body)
    if (req.body.paymentStatus) {
        // Safe check: Prevent changing paid Stripe orders manually if you want extra security
        if (order.paymentMethod === "Stripe" && order.paymentInfo?.status === "paid") {
            return next(new ErrorHandler(" cannot manually alter a successful Stripe payment status", 400));
        }
        
        order.paymentInfo.status = req.body.paymentStatus;
    }

    if (req.body.status === "Delivered") {
        order.deliveredAt = Date.now();
    }

    await order.save();

    res.status(200).json({
        success: true,
        order
    });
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


async function getSalesData(startDate, endDate) {

    const salesData = await Order.aggregate(
        [
            {

                  // stage 1=> filter results

                  $match:{

                        createdAt:{

                            $gte:new Date(startDate),
                            $lte:new Date(endDate),


                        },
                  },
            },

            {

                // stage 2 =  group data
                $group:{

                    _id:{

                        date:{$dateToString:{format:"%Y-%m-%d", date:"$createdAt"}}
                    },

                    totalSales:{$sum:"$totalAmount"},
                    numOrder:{$sum:1},// count the number of orders

                },
            },
        ],
    )

    console.log("salesData:",salesData);

    // create a map to store sales data and num of orders 
    const salseMap=new Map();

    let totalSales=0;
    let totalnumOrders=0;

    salesData.forEach((entry)=>{

        const date=entry?._id.date;
        const sales=entry?.totalSales;
        const numOrders=entry?.numOrder;

        salseMap.set(date,{sales, numOrders});
        totalSales +=sales;
        totalnumOrders +=numOrders;

    });

    // generate an array of dates between start and & end dates
    const datesBetween=getDatesBetween(startDate, endDate);
    console.log("datesBetween=", datesBetween);

    // create final sales data array with 0 for dates with no orders

    const finalSalesData=datesBetween.map((date)=>({

        date,
        sales:(salseMap.get(date) || {sales:0}).sales,
        numOrders:(salseMap.get(date) || {numOrders:0}).numOrders,

    }));

    console.log("finalSalesData=", finalSalesData);
    return {salesData: finalSalesData, totalSales, totalnumOrders}

};

function getDatesBetween(startDate, endDate){

    const dates=[];
    let currentDate=new Date(startDate);
    while(currentDate <= new Date(endDate))
    {
        const formattedDate=currentDate.toISOString().split("T")[0];
        dates.push(formattedDate);
        currentDate.setDate(currentDate.getDate() + 1);
    }

    return dates;
}
// get sales data  => /api/v1/admin/get_sales

export const getSales = catchAsyncError(async (req, res, next) => {

    const startDate = new Date(req.query.startDate);
    const endDate = new Date(req.query.endDate);

    startDate.setUTCHours(0, 0, 0, 0);
    endDate.setUTCHours(23, 59, 59, 999);

    const {salesData, totalSales, totalnumOrders} = await getSalesData(startDate, endDate);

    res.status(200).json({
        success: true,
        salesData,
        totalSales, 
        totalnumOrders
    })

});






