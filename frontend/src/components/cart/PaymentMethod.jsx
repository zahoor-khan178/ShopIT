import { useEffect, useState } from "react";
import MetaData from "../layout/MetaData";
import CheckoutSteps from "./CheckoutSteps";
import { useSelector } from "react-redux";
import { calculateOrderCost } from "../Helper/Helper";
import { useCreateNewOrderMutation } from "../../redux/API/orderApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";


const PaymentMethod = () => {

    const [method, setMethod] = useState("");
    const navigate = useNavigate();
    const { shippingInfo, cartItems } = useSelector((state) => state.cart);
    const [createNewOrder, { error, isSuccess }] = useCreateNewOrderMutation();

    useEffect(() => {

        if (error) {
           

            toast.error(
                error?.data?.message ||
                error?.error ||
                "Something went wrong"
            );
        }

        if (isSuccess) {
            navigate("/");
        }

    }, [error, isSuccess, navigate]);


    const {
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice } = calculateOrderCost(cartItems);

    const submitHandler = async (e) => {

        e.preventDefault();

        if (method === "COD") {
            // create COD order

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

            await createNewOrder(orderData).unwrap();


        }

        if (method === "Card") {
            // Stripe Checkout

            alert("Card");
        }

    }

    return (

        <>
            <MetaData title={"Payment Method"} />

            <CheckoutSteps Shipping ConfirmOrder Payment />

            <div className="row wrapper">
                <div className="col-10 col-lg-5">
                    <form
                        className="shadow rounded bg-body"
                        onSubmit={submitHandler}
                    >
                        <h2 className="mb-4">Select Payment Method</h2>

                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="payment_mode"
                                id="codradio"
                                value={method}
                                onChange={(e) => setMethod("COD")}
                            />
                            <label className="form-check-label" htmlFor="codradio">
                                Cash on Delivery
                            </label>
                        </div>
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="payment_mode"
                                id="cardradio"
                                value={method}
                                onChange={(e) => setMethod("Card")}
                            />
                            <label className="form-check-label" htmlFor="cardradio">
                                Card - VISA, MasterCard
                            </label>
                        </div>

                        <button id="shipping_btn" type="submit" className="btn py-2 w-100">
                            CONTINUE
                        </button>
                    </form>
                </div>
            </div>

        </>

    )
};



export default PaymentMethod;