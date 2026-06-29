import { Link, useNavigate } from "react-router-dom";
import MetaData from "../layout/MetaData";
import { useDispatch, useSelector } from "react-redux";
import { setCartItem, removeCartItem } from "../../redux/features/cartSlice.js";
import toast from "react-hot-toast";

const Cart = () => {
    const navigate = useNavigate();
    const { cartItems } = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    const increaseQty = (item, quantity) => {
        const newQty = quantity + 1;
        if (newQty > item?.stock) return;
        setItemTocart(item, newQty, "Quantity increased");
    };

    const decreaseQty = (item, quantity) => {
        const newQty = quantity - 1;
        if (newQty <= 0) return;
        setItemTocart(item, newQty, "Quantity decreased");
    };

    const setItemTocart = (item, newQty, message) => {
        const cartItem = {
            product: item?.product,
            name: item?.name,
            price: item?.price,
            image: item?.image,
            stock: item?.stock,
            quantity: newQty,
        };

        dispatch(setCartItem(cartItem));
        toast.success(message);
    };

    const removeCartItemHandler = (id) => {
        dispatch(removeCartItem(id));
    };

    const checkoutHandler = () => {
        navigate("/shipping");
    };

    return (
        <>
            <MetaData title={"your cart"} />
            {cartItems.length === 0 ? (
                <div className="container text-center my-5 py-5">
                    <h2 className="mt-5 text-muted">Your Cart is Empty</h2>
                    <Link to="/" className="btn btn-primary mt-3">Continue Shopping</Link>
                </div>
            ) : (
                <div className="container">
                    <h2 className="mt-5 mb-4">Your Cart: <b>{cartItems.length}</b></h2>

                    <div className="row g-4 d-flex justify-content-between">
                        {/* Cart Items List */}
                        <div className="col-12 col-lg-8">
                            {cartItems?.map((item) => (
                                <div key={item?.product}>
                                    <hr />
                                    <div className="cart-item py-2" data-key={item?.product}>
                                        {/* Added gy-3 to manage clean item rows spacing on stacked screens */}
                                        <div className="row align-items-center gy-3">
                                            
                                            {/* Product Image */}
                                            <div className="col-4 col-sm-3 col-lg-2 text-center">
                                                <img
                                                    src={item?.image}
                                                    alt={item?.name || "Product Image"}
                                                    className="img-fluid rounded"
                                                    style={{ maxHeight: "90px", objectFit: "contain" }}
                                                />
                                            </div>

                                            {/* Product Name String */}
                                            <div className="col-8 col-sm-4 col-lg-3">
                                                <Link to={`/product/${item?.product}`} className="fw-bold text-decoration-none text-dark">
                                                    {item?.name}
                                                </Link>
                                            </div>

                                            {/* Pricing Metric Box */}
                                            <div className="col-4 col-sm-2 col-lg-2 text-sm-center">
                                                <p id="card_item_price" className="mb-0 fw-bold text-warning fs-5">
                                                    ${item?.price}
                                                </p>
                                            </div>

                                            {/* Quantity Selector Unit - Keeps operations explicitly inline horizontally */}
                                            <div className="col-5 col-sm-2 col-lg-3 d-flex justify-content-sm-center">
                                                <div className="stockCounter d-flex align-items-center overflow-hidden">
                                                    <button 
                                                        className="btn btn-sm btn-danger px-3 py-1 border-0 rounded-0 minus" 
                                                        onClick={() => decreaseQty(item, item.quantity)}
                                                    >
                                                        -
                                                    </button>
                                                    <input
                                                        type="number"
                                                        className="form-control text-center bg-transparent border-0 count"
                                                        style={{ width: "45px", fontWeight: "600" }}
                                                        value={item.quantity}
                                                        readOnly
                                                    />
                                                    <button 
                                                        className="btn btn-sm btn-primary px-3 py-1 border-0 rounded-0 plus" 
                                                        onClick={() => increaseQty(item, item.quantity)}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Trash Action Button */}
                                            <div className="col-3 col-sm-1 col-lg-2 text-end text-sm-center">
                                                <button
                                                    id="delete_cart_item"
                                                    className="btn btn-outline-danger btn-sm rounded-circle p-2"
                                                    onClick={() => removeCartItemHandler(item?.product)}
                                                    title="Remove item"
                                                >
                                                    <i className="fa fa-trash fs-6 mx-1"></i>
                                                </button>
                                            </div>

                                        </div>
                                    </div>
                                    <hr />
                                </div>
                            ))}
                        </div>

                        {/* Order Summary Summary Panel Cards */}
                        <div className="col-12 col-lg-3">
                            <div id="order_summary" className="card border p-4 shadow-sm rounded">
                                <h4 className="card-title mb-3">Order Summary</h4>
                                <hr className="mt-0" />
                                
                                <div className="d-flex justify-content-between mb-2">
                                    <span>Units:</span>
                                    <span className="order-summary-values fw-bold">
                                        {cartItems?.reduce((acc, item) => acc + item?.quantity, 0)} (Units)
                                    </span>
                                </div>

                                <div className="d-flex justify-content-between mb-3">
                                    <span>Est. total:</span>
                                    <span className="order-summary-values fw-bold text-success fs-5">
                                        ${cartItems?.reduce((acc, item) => acc + item?.quantity * item?.price, 0).toFixed(2)}
                                    </span>
                                </div>
                                
                                <hr />
                                
                                <button 
                                    id="checkout_btn" 
                                    className="btn btn-warning w-100 fw-bold py-2 shadow-sm text-white"
                                    onClick={checkoutHandler}
                                >
                                    Check out
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            )}
        </>
    );
};

export default Cart;