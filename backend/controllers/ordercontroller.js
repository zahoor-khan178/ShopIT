
import catchAsyncError from "../middlewares/catchAsyncError.js";
import Errorhandler from "../utils/errorhandler.js";
import Order from "../models/order.js";
import Product from "../models/product.js";
import apiFilter from "../utils/apiFilter.js";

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
    const resperpage = 8;

    // 1. Initialize API Filter directly tracking the logged-in user's orders
    const baseQuery = Order.find({ user: req.user._id });
    
    // 2. Feed base query and incoming request variables into the builder utility
    const apifilter = new apiFilter(baseQuery, req.query).search().filters();

    // 3. Capture totals matching filter strings prior to paginating segments
    const filteredOrdersCount = await apifilter.query.clone().countDocuments();

    // 4. Implement conditional sort parameter mapping matching user table clicks
    if (req.query.sort === "asc" || req.query.sort === "desc") {
        apifilter.query = apifilter.query.sort({ totalAmount: req.query.sort });
    } else {
        // Fallback default: display newly generated order paths first
        apifilter.query = apifilter.query.sort({ createdAt: -1 });
    }

    // 5. Slice query payloads safely via page segment markers
    apifilter.pagination(resperpage);
    const orders = await apifilter.query;

    if (!orders) {
        return next(new Errorhandler("No order logs found for account record", 404));
    }

    // 6. Expose structural metadata properties downstream
    res.status(200).json({
        resperpage,
        filteredOrdersCount,
        orders,
    });
});


// get all orders  => /api/v1/admin/order
export const allOrders = catchAsyncError(async (req, res, next) => {
    // 1. Define how many items to display per page for the admin view
    const resperpage = 8;

    // 2. Initialize apiFilter with the Order model and incoming request query tracking
    const apifilter = new apiFilter(Order, req.query).search().filters();

    // 3. Obtain total matching documents count before slicing for pagination
    const filteredOrdersCount = await apifilter.query.clone().countDocuments();

    // 4. Apply skip offsets using standard pagination logic
    apifilter.pagination(resperpage);

    // 5. Execute the final filtered/paginated query matching criteria
    const orders = await apifilter.query.clone();

    if (!orders) {
        return next(new Errorhandler("Orders not found", 404));
    }

    // 6. Send the payload structure back matching the frontend contract expectancies
    res.status(200).json({
        resperpage,
        filteredOrdersCount,
        orders,
    });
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






