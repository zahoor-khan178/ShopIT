import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    MDBTable,
    MDBTableHead,
    MDBTableBody
} from "mdb-react-ui-kit";
import Loader from "../layout/Loader";
import toast from "react-hot-toast";
import MetaData from "../layout/MetaData";
import { useDispatch } from "react-redux";
// Import Redux hooks for Admin Orders
import { useGetAdminOrdersQuery, useDeleteOrderMutation } from "../../redux/API/orderApi";
import AdminLayout from "../layout/AdminLayout";

const ListOrders = () => {
    const { data, isLoading, error } = useGetAdminOrdersQuery();
    
    // Initialize the delete order mutation hook
    const [deleteOrder, { isLoading: isDeleteLoading, error: deleteError, isSuccess }] = useDeleteOrderMutation();

    const [search, setSearch] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message || "Something went wrong");
        }

        // Handle error response from a deletion attempt
        if (deleteError) {
            toast.error(deleteError?.data?.message || "Failed to delete order");
        }

        // Handle a successful deletion confirmation
        if (isSuccess) {
            toast.success("Order Deleted Successfully");
        }
       
    }, [error, deleteError, isSuccess, dispatch, navigate]);

    // Action handler to trigger the mutation with custom confirmation toast alert
    const deleteOrderHandler = (id) => {
        toast((t) => (
            <div style={{ padding: "5px" }}>
                <p className="mb-2" style={{ fontSize: "14px", fontWeight: "600", color: "#333" }}>
                    Are you sure you want to delete this order?
                </p>
                <div className="d-flex justify-content-end gap-2 mt-3">
                    {/* Cancel Button */}
                    <button 
                        className="btn btn-sm btn-light"
                        style={{ border: "1px solid #ddd", padding: "4px 12px" }}
                        onClick={() => toast.dismiss(t.id)} // Closes the alert safely
                    >
                        Cancel
                    </button>
                    {/* Confirm Button */}
                    <button 
                        className="btn btn-sm btn-danger"
                        style={{ padding: "4px 12px" }}
                        onClick={() => {
                            toast.dismiss(t.id); // Dismisses prompt
                            deleteOrder(id);     // Fires the RTK Query mutation
                        }}
                    >
                        Delete
                    </button>
                </div>
            </div>
        ), {
            duration: Infinity, // Keeps the custom alert visible until actioned
            position: 'top-center',
            style: {
                minWidth: '320px',
                borderRadius: '8px',
                background: '#fff',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            }
        });
    };

    if (isLoading) return <Loader />;

    // Filter across Order ID, Payment Status, and Order Status
    const allOrders =
        data?.orders?.filter((order) => {
            const searchText = search.toLowerCase();

            const searchableData = `
                ${order?._id}
                ${order?.paymentInfo?.status}
                ${order?.orderStatus}
            `.toLowerCase();

            return searchableData.includes(searchText);
        }) || [];

    return (
        <>
        <AdminLayout>
            <MetaData title={"All Orders"} />
            <div className="container">
                <h3 className="my-4">All Orders</h3>

                {/* Search + Entries */}
                <div className="row align-items-center mb-3">
                    {/* Total Entries */}
                    <div className="col-md-3">
                        <h6 className="mb-0">
                            Total Entries: {allOrders.length}
                        </h6>
                    </div>

                    {/* Search */}
                    <div className="col-md-6">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search orders..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <MDBTable bordered striped hover responsive>
                    <MDBTableHead>
                        <tr>
                            <th>Order ID</th>
                            <th>Payment Status</th>
                            <th>Order Status</th>
                            <th>Actions</th>
                        </tr>
                    </MDBTableHead>

                    <MDBTableBody>
                        {allOrders.length > 0 ? (
                            allOrders.map((order) => (
                                <tr key={order?._id}>
                                    <td>{order?._id}</td>
                                    <td>
                                        <span className={
                                            order?.paymentInfo?.status?.toLowerCase() === "paid" 
                                                ? "text-success fw-bold" 
                                                : "text-danger fw-bold"
                                        }>
                                            {order?.paymentInfo?.status?.toUpperCase()}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={
                                            order?.orderStatus === "Delivered" 
                                                ? "text-success" 
                                                : "text-warning"
                                        }>
                                            {order?.orderStatus}
                                        </span>
                                    </td>
                                    <td>
                                        {/* Process/Edit Order Status */}
                                        <Link
                                            to={`/admin/update/${order?._id}`}
                                            className="btn btn-outline-primary btn-sm"
                                        >
                                            <i className="fa fa-pencil"></i>
                                        </Link>

                                        {/* Delete Action Button with Confirmation Trigger */}
                                        <button
                                            className="btn btn-outline-danger btn-sm ms-2"
                                            disabled={isDeleteLoading}
                                            onClick={() => deleteOrderHandler(order?._id)}
                                        >
                                            <i className="fa fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="text-center">
                                    No Orders Found
                                </td>
                            </tr>
                        )}
                    </MDBTableBody>
                </MDBTable>
            </div>
        </AdminLayout>
        </>
    );
};

export default ListOrders;