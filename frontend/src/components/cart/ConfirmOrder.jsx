import { Link } from "react-router-dom";
import MetaData from "../layout/MetaData";
import { useSelector } from "react-redux";
import { calculateOrderCost } from "../Helper/Helper";
import CheckoutSteps from "./CheckoutSteps";

const ConfirmOrder = () => {
    const { cartItems, shippingInfo } = useSelector((state) => state.cart);
    const { user } = useSelector((state) => state.user);
    const { 
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice 
    } = calculateOrderCost(cartItems);

    return (
        <>
            <MetaData title={"confirm order info"} />

            <CheckoutSteps Shipping ConfirmOrder />

            <div className="container my-4">
                {/* Fixed layout collapsing row bugs on small screens with gy-4 */}
                <div className="row d-flex justify-content-between gy-4">
                    
                    {/* Shipping Info & Cart Items Detail Container */}
                    <div className="col-12 col-lg-8 order-confirm">
                        <h4 className="mb-3">Shipping Info</h4>
                        <p className="mb-2"><b>Name:</b> {user?.name}</p>
                        <p className="mb-2"><b>Phone:</b> {shippingInfo?.phoneNo}</p>
                        <p className="mb-4">
                            <b>Address:</b> {shippingInfo?.address}, {shippingInfo?.city}, {shippingInfo?.zipCode}, {shippingInfo?.country}
                        </p>

                        <hr />
                        {/* FIX: Moved heading outside the loop block so it renders exactly once */}
                        <h4 className="mt-4 mb-3">Your Cart Items:</h4>
                        <hr />

                        {cartItems?.map((item) => (
                            <div key={item?.product}>
                                <div className="cart-item my-2">
                                    <div className="row align-items-center gy-3">
                                        
                                        {/* Product Image Panel */}
                                        <div className="col-4 col-md-2 text-center">
                                            <img
                                                src={item?.image}
                                                alt={item?.name || "Product Image"}
                                                className="img-fluid rounded"
                                                style={{ maxHeight: "50px", objectFit: "contain" }}
                                            />
                                        </div>

                                        {/* Product Name String links */}
                                        <div className="col-8 col-md-6">
                                            <Link to={`/product/${item?.product}`} className="text-decoration-none text-dark fw-bold">
                                                {item?.name}
                                            </Link>
                                        </div>

                                        {/* Price Calculation Output Box */}
                                        <div className="col-12 col-md-4 text-md-end">
                                            <p className="mb-0 fs-6 text-muted">
                                                {item?.quantity} x ${item?.price} = {" "}
                                                <span className="text-dark fw-bold">${(item?.quantity * item?.price).toFixed(2)}</span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <hr />
                            </div>
                        ))}
                    </div>

                    {/* Order Summary Panel Card UI Layout */}
                    <div className="col-12 col-lg-3">
                        <div id="order_summary" className="card border p-4 shadow-sm rounded bg-white">
                            <h4 className="card-title mb-3">Order Summary</h4>
                            <hr className="mt-0" />
                            
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Subtotal:</span>
                                <span className="order-summary-values fw-bold">${itemsPrice}</span>
                            </div>
                            
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Shipping:</span>
                                <span className="order-summary-values fw-bold">${shippingPrice}</span>
                            </div>

                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-muted">Tax:</span>
                                <span className="order-summary-values fw-bold">${taxPrice}</span>
                            </div>

                            <hr />

                            <div className="d-flex justify-content-between mb-4">
                                <span className="fw-bold">Total:</span>
                                <span className="order-summary-values fw-bold text-success fs-5">${totalPrice}</span>
                            </div>

                            <Link to="/payment_method" id="checkout_btn" className="btn btn-warning w-100 fw-bold py-2 shadow-sm text-white">
                                Proceed to Payment
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default ConfirmOrder;