import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../layout/Loader";
import toast from "react-hot-toast";
import MetaData from "../layout/MetaData";
import AdminLayout from "../layout/AdminLayout";
import { useOrderDetailsQuery, useUpdateOrderMutation } from "../../redux/API/orderApi";

const ProcessOrder = () => {
    const { id } = useParams(); 
    // isFetching is true on the first load AND whenever the order is refetched (e.g. after an update)
    const { data, isFetching, error } = useOrderDetailsQuery(id);
    const [updateOrder, { isLoading: isUpdateLoading, error: updateError, isSuccess }] = useUpdateOrderMutation();

    const [status, setStatus] = useState("");
    const [paymentStatus, setPaymentStatus] = useState(""); // Track payment status selection

    useEffect(() => {
        if (data?.order) {
            setStatus(data?.order?.orderStatus || "");
            setPaymentStatus(data?.order?.paymentInfo?.status || ""); // Sync default backend value
        }
    }, [data]);

    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message || "Something went wrong fetching details");
        }
        if (updateError) {
            toast.error(updateError?.data?.message || "Failed to update order");
        }
        if (isSuccess) {
            toast.success("Order Updated Successfully");
        }
    }, [error, updateError, isSuccess]);

    // Keep the admin layout visible while the order loads
    if (isFetching) {
        return (
            <AdminLayout>
                <MetaData title={"Process Order"} />
                <Loader />
            </AdminLayout>
        );
    }

    const order = data?.order || {};
    const {
        shippingInfo = {},
        orderItems = [],
        paymentInfo = {},
        user = {},
        totalAmount = 0,
        orderStatus = "",
        paymentMethod = ""
    } = order;

    const isPaid = paymentInfo?.status?.toLowerCase() === "paid";
    const paymentStatusColor = isPaid ? "text-success fw-bold" : "text-danger fw-bold";
    const orderStatusColor = orderStatus === "Delivered" ? "text-success fw-bold" : "text-warning fw-bold";

    // Dynamic condition: Is the dropdown change allowed?
    const isStripeRoute = paymentMethod?.toLowerCase() === "stripe";

    const updateOrderHandler = async () => {
        // Send both fields to the backend endpoint
        const orderData = { 
            status, 
            paymentStatus 
        };
        await updateOrder({ id, body: orderData });
    };

    return (
        <AdminLayout>
            <MetaData title={`Process Order #${order?._id}`} />
            <div className="container py-4">
                <div className="row d-flex justify-content-around">
                    
                    {/* Left Details Panel */}
                    <div className="col-12 col-lg-8 order-details">
                        <h3 className="mt-2 mb-4 text-dark fw-semibold">Order Details</h3>
                        <table className="table table-striped table-bordered align-middle">
                            <tbody>
                                <tr>
                                    <th scope="row" style={{ width: "30%" }}>ID</th>
                                    <td className="text-muted font-monospace">{order?._id}</td>
                                </tr>
                                <tr>
                                    <th scope="row">Status</th>
                                    <td className={orderStatusColor}>{orderStatus}</td>
                                </tr>
                            </tbody>
                        </table>

                        <h3 className="mt-5 mb-4 text-dark fw-semibold">Shipping Info</h3>
                        <table className="table table-striped table-bordered align-middle">
                            <tbody>
                                <tr>
                                    <th scope="row" style={{ width: "30%" }}>Name</th>
                                    <td>{shippingInfo?.name || user?.name}</td>
                                </tr>
                                <tr>
                                    <th scope="row">Phone No</th>
                                    <td>{shippingInfo?.phoneNo}</td>
                                </tr>
                                <tr>
                                    <th scope="row">Address</th>
                                    <td>{`${shippingInfo?.address}, ${shippingInfo?.city}, ${shippingInfo?.zipCode || ""}, ${shippingInfo?.country}`}</td>
                                </tr>
                            </tbody>
                        </table>

                        <h3 className="mt-5 mb-4 text-dark fw-semibold">Payment Info</h3>
                        <table className="table table-striped table-bordered align-middle">
                            <tbody>
                                <tr>
                                    <th scope="row" style={{ width: "30%" }}>Status</th>
                                    <td className={paymentStatusColor}>{paymentInfo?.status?.toUpperCase()}</td>
                                </tr>
                                <tr>
                                    <th scope="row">Method</th>
                                    <td><span className="badge bg-secondary">{paymentMethod?.toUpperCase()}</span></td>
                                </tr>
                                <tr>
                                    <th scope="row">Stripe ID</th>
                                    <td className="font-monospace text-muted">{paymentInfo?.id || "Nill"}</td>
                                </tr>
                                <tr>
                                    <th scope="row">Amount</th>
                                    <td className="fw-bold text-dark">${Number(totalAmount || 0).toFixed(2)}</td>
                                </tr>
                            </tbody>
                        </table>

                        <h3 className="mt-5 my-4 text-dark fw-semibold">Order Items:</h3>
                        <hr />
                        <div className="cart-item my-1">
                            {orderItems?.map((item) => (
                                <div className="row my-4 align-items-center" key={item?.product}>
                                    <div className="col-4 col-lg-2">
                                        <img
                                            src={item?.image || "/images/default_product.png"}
                                            alt={item?.name}
                                            height="45"
                                            width="65"
                                            className="img-fluid rounded border"
                                        />
                                    </div>
                                    <div className="col-5 col-lg-5">
                                        <Link to={`/product/${item?.product}`} className="text-decoration-none fw-medium">
                                            {item?.name}
                                        </Link>
                                    </div>
                                    <div className="col-4 col-lg-2 mt-2 mt-lg-0">
                                        <p className="mb-0 text-muted">${Number(item?.price || 0).toFixed(2)}</p>
                                    </div>
                                    <div className="col-4 col-lg-3 mt-2 mt-lg-0">
                                        <p className="mb-0 fw-semibold">{item?.quantity} Piece(s)</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <hr />
                    </div>

                    {/* Right Administrative Update Controls Sidebar Panel */}
                    <div className="col-12 col-lg-3 mt-lg-2 mt-5">
                        
                        {/* Section 1: Order Delivery Status */}
                        <h4 className="my-4 fw-semibold text-dark">Order Status</h4>
                        <div className="mb-3">
                            <select 
                                className="form-select border-2" 
                                name="status" 
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                disabled={orderStatus === "Delivered"}
                            >
                                <option value="Processing">Processing</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Delivered">Delivered</option>
                            </select>
                        </div>

                        {/* Section 2: Conditional Payment Status Dropdown Selector */}
                        <h4 className="mt-4 mb-3 fw-semibold text-dark">Payment Status</h4>
                        <div className="mb-4">
                            <select 
                                className="form-select border-2" 
                                name="paymentStatus" 
                                value={paymentStatus}
                                onChange={(e) => setPaymentStatus(e.target.value)}
                                // Disable if order is delivered OR if it was paid digitally through Stripe
                                disabled={orderStatus === "Delivered" || isStripeRoute || paymentStatus === "paid"}
                            >
                                <option value="Not Paid">Not Paid</option>
                                <option value="Paid">Paid</option>
                            </select>
                            {isStripeRoute && (
                                <small className="text-muted d-block mt-1">
                                    ℹ️ Stripe transaction records are managed automatically.
                                </small>
                            )}
                        </div>

                        <button 
                            className="btn btn-primary w-100 py-2 fw-semibold mb-4"
                            onClick={updateOrderHandler}
                            disabled={isUpdateLoading || orderStatus === "Delivered"}
                        >
                            {isUpdateLoading ? "Updating..." : "Update Status"}
                        </button>

                        <h4 className="mt-4 mb-3 fw-semibold text-dark">Order Invoice</h4>
                        <Link 
                            to={`/invoice/order/${order?._id}`} 
                            className="btn btn-success w-100 py-2 fw-semibold"
                        >
                            <i className="fa fa-print me-2"></i> Generate Invoice
                        </Link>
                    </div>

                </div>
            </div>
        </AdminLayout>
    );
};

export default ProcessOrder;
