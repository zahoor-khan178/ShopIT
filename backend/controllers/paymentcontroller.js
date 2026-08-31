
// create stripe checkout session = /api/v1/payment/checkout_session

import catchAsyncError from "../middlewares/catchAsyncError.js";
import Order from "../models/order.js";
import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);



export const stripeCheckoutSession = catchAsyncError(async (req, res, next) => {


    console.log("========== STRIPE CHECKOUT SESSION ==========");
    console.log("BODY:", req.body);

    const body = req.body;

    const shippingInfo = body?.shippingInfo;

    const line_items = body?.orderItems?.map((item) => {

        return {

            price_data: {

                currency: "usd",
                product_data: {

                    name: item?.name,
                    images: [item?.image],
                    metadata: { productId: item?.product }
                },

                unit_amount: item?.price * 100,
            },

            tax_rates: ["txr_1Te8W1CghUdrIgquExJ5ZSLp"],
            quantity: item?.quantity,
        }
    });
    const shipping_rate = body.itemsPrice >= 200 ? "shr_1Te8L3CghUdrIgquBB5fJBOv" : "shr_1Te8MZCghUdrIgqumWVMsZAT";

    const session = await stripe.checkout.sessions.create(
        {
            payment_method_types: ["card"],
            success_url: `${process.env.FRONTEND_URL}/me/order?order_success=true`,
            cancel_url: `${process.env.FRONTEND_URL}`,
            customer_email: req?.user?.email,
            client_reference_id: req?.user?._id?.toString(),
            mode: "payment",
            metadata: { ...shippingInfo, itemsPrice: body?.itemsPrice },
            shipping_options: [
                {

                    shipping_rate,

                },

            ],

            line_items,



        },

    );




    res.status(200).json({

        url: session?.url,
    })


});





const getOrderItems = async (line_items) => {

    return new Promise((reslove, reject) => {

        let carItems = [];

        line_items?.data?.forEach(async (item) => {

            const product = await stripe.products.retrieve(item?.price?.product);
            const productId = product.metadata.productId;



            carItems.push({

                product: productId,
                name: product.name,
                price: item.price.unit_amount_decimal / 100, //This line converts a price stored in cents (or the smallest currency sub-unit) 
                                                             // into dollars (or the main currency unit).
                quantity: item.quantity,
                image: product.images[0],
            });

            if (carItems.length === line_items?.data.length) {
                reslove(carItems);
            }


        })


    });

};

// create new order after payment = /api/v1/payment/webhook

export const stripeWebhook = catchAsyncError(
    async (req, res, next) => {


        console.log("🔥 WEBHOOK HIT");

            
        try {

            const signature = req.headers["stripe-signature"];



            const event = stripe.webhooks.constructEvent(
                req.body,
                signature,
                process.env.STRIPE_WEBHOOK_SECRET
            );



            if (event.type === "checkout.session.completed") {


                const session = event.data.object;


                const line_items = await stripe.checkout.sessions.listLineItems(session.id);
                const orderItems = await getOrderItems(line_items);

                const user = session.client_reference_id;

                const totalAmount = session.amount_total / 100;
                const taxAmount = session.total_details.amount_tax / 100;
                const shippingAmount = session.total_details.amount_shipping / 100;
                const itemsPrice = session.metadata.itemsPrice;

                const shippingInfo = {

                    address: session.metadata.address,
                    city: session.metadata.city,
                    phoneNo: session.metadata.phoneNo,
                    zipCode: session.metadata.zipCode,
                    country: session.metadata.country,
                };


                const paymentInfo = {

                    id: session.payment_intent,
                    status: session.payment_status,
                };

                const orderData = {

                    orderItems,
                    shippingInfo,
                    itemsPrice,
                    taxAmount,
                    shippingAmount,
                    totalAmount,
                    paymentInfo,
                    paymentMethod: "Card",
                    user,

                };

                const existingOrder = await Order.findOne({
                    "paymentInfo.id": session.payment_intent
                });

                if (existingOrder) {
                    return res.status(200).json({
                        success: true,
                        message: "Order already exists"
                    });
                }

                const order = await Order.create(orderData);
                console.log("========================================================");
                console.log("order created successfully");
                console.log("order id =", order._id);
                console.log("========================================================");


            }

            res.status(200).json({ success: true })


        } catch (error) {
            console.log("========================================================");
            console.log("Error:", error);
            console.log("========================================================");

            return res.status(400).json({
                success: false,
                message: error.message
            });
        }
    });