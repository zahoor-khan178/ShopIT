import { useEffect, useState } from "react";
import MetaData from "../layout/MetaData";
import CheckoutSteps from "./CheckoutSteps";
import { useSelector } from "react-redux";
import { calculateOrderCost } from "../Helper/Helper";
import {
    useCreateNewOrderMutation,
    useStripeCheckoutSessionMutation
} from "../../redux/API/orderApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const PaymentMethod = () => {

    const [method, setMethod] = useState("");

    const navigate = useNavigate();

    const { shippingInfo, cartItems } = useSelector(
        (state) => state.cart
    );

    const [
        createNewOrder,
        {
            error,
            isSuccess
        }
    ] = useCreateNewOrderMutation();

    const [
        stripeCheckoutSession,
        {
            data: checkoutData,
            error: checkoutError,
            isLoading
        }
    ] = useStripeCheckoutSessionMutation();

    const {
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice
    } = calculateOrderCost(cartItems);

    useEffect(() => {

        if (checkoutData?.url) {
            window.location.href = checkoutData.url;
        }

    }, [checkoutData]);

    useEffect(() => {

        if (error) {

            toast.error(
                error?.data?.message ||
                error?.error ||
                "Something went wrong"
            );
        }

        if (checkoutError) {

            toast.error(
                checkoutError?.data?.message ||
                checkoutError?.error ||
                "Checkout failed"
            );
        }

       if (isSuccess) {

        navigate("/me/order?order_success=true");

    
} }, [error, checkoutError, isSuccess, navigate, method]);

    const submitHandler = async (e) => {

        e.preventDefault();

       

        if (!method) {
            toast.error("Please select a payment method");
            return;
        }

        // ================= COD =================

        if (method === "COD") {

           

            const orderData = {

                shippingInfo,
                orderItems: cartItems,
                itemsPrice,
                shippingAmount: shippingPrice,
                taxAmount: taxPrice,
                totalAmount: totalPrice,

                paymentInfo: {
                    status: "Not Paid"
                },

                paymentMethod: "COD",
            };

            console.log("ORDER DATA:", orderData);

            try {

                const result =
                    await createNewOrder(orderData).unwrap();

                console.log(
                    "ORDER CREATED:",
                    result
                );

                toast.success("Order placed successfully");

            } catch (err) {

                console.log(
                    "CREATE ORDER ERROR:",
                    err
                );

                toast.error(
                    err?.data?.message ||
                    "Failed to create order"
                );
            }
        }

        // ================= CARD =================

        if (method === "Card") {

            

            const orderData = {

                shippingInfo,
                orderItems: cartItems,
                itemsPrice,
                shippingAmount: shippingPrice,
                taxAmount: taxPrice,
                totalAmount: totalPrice,
            };

           

            try {

                await stripeCheckoutSession(
                    orderData
                ).unwrap();

            } catch (err) {

                console.log(
                    "STRIPE ERROR:",
                    err
                );

                toast.error(
                    err?.data?.message ||
                    "Checkout failed"
                );
            }
        }
    };

    return (
        <>
            <MetaData title={"Payment Method"} />

            <CheckoutSteps
                Shipping
                ConfirmOrder
                Payment
            />

            <div className="row wrapper">
                <div className="col-10 col-lg-5">

                    <form
                        className="shadow rounded bg-body"
                        onSubmit={submitHandler}
                    >

                        <h2 className="mb-4">
                            Select Payment Method
                        </h2>

                        <div className="form-check">

                            <input
                                className="form-check-input"
                                type="radio"
                                name="payment_mode"
                                id="codradio"
                                value="COD"
                                checked={method === "COD"}
                                onChange={() =>
                                    setMethod("COD")
                                }
                            />

                            <label
                                className="form-check-label"
                                htmlFor="codradio"
                            >
                                Cash on Delivery
                            </label>

                        </div>

                        <div className="form-check">

                            <input
                                className="form-check-input"
                                type="radio"
                                name="payment_mode"
                                id="cardradio"
                                value="Card"
                                checked={method === "Card"}
                                onChange={() =>
                                    setMethod("Card")
                                }
                            />

                            <label
                                className="form-check-label"
                                htmlFor="cardradio"
                            >
                                Card - VISA, MasterCard
                            </label>

                        </div>

                        <button
                            id="shipping_btn"
                            type="submit"
                            className="btn py-2 w-100"
                            disabled={isLoading}
                        >
                            CONTINUE
                        </button>

                    </form>

                </div>
            </div>
        </>
    );
};

export default PaymentMethod;