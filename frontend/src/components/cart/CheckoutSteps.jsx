import { Link } from "react-router-dom";

const CheckoutSteps = ({ Shipping, ConfirmOrder, Payment }) => {
    return (
        <div className="checkout-progress mt-5">

            {Shipping ? <Link
                to="/shipping"
                className="checkout-link"
            >
                <div className="triangle2-active"></div>
                <div className="step active-step">Shipping</div>
                <div className="triangle-active"></div>
            </Link> : <Link
                to="#!"
                className="checkout-link"
            >
                <div className="triangle2-incomplete"></div>
                <div className="step incomplete">Shipping</div>
                <div className="triangle-incomplete"></div>
            </Link>}



            {ConfirmOrder ? <Link
                to="/confirm_order"
                className="checkout-link"
            >
                <div className="triangle2-active"></div>
                <div className="step active-step">Confirm Order</div>
                <div className="triangle-active"></div>
            </Link> : <Link
                to="#!"
                className="checkout-link"
            >
                <div className="triangle2-incomplete"></div>
                <div className="step incomplete">Confirm Order</div>
                <div className="triangle-incomplete"></div>
            </Link>
            }


            {Payment ? <Link
                to="/payment_method"
                className="checkout-link"
            >
                <div className="triangle2-active"></div>
                <div className="step active-step">Payment</div>
                <div className="triangle-active"></div>
            </Link> : <Link
                to="#!"
                className="checkout-link"
            >
                <div className="triangle2-incomplete"></div>
                <div className="step incomplete">Payment</div>
                <div className="triangle-incomplete"></div>
            </Link>}






        </div>
    );
};

export default CheckoutSteps;