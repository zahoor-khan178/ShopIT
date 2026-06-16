import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
    MDBTable,
    MDBTableHead,
    MDBTableBody
} from "mdb-react-ui-kit";
import Loader from "../layout/Loader";
import toast from "react-hot-toast";
import MetaData from "../layout/MetaData";
import { useDispatch } from "react-redux";
import { useGetAdminOrdersQuery, useDeleteOrderMutation } from "../../redux/API/orderApi";
import AdminLayout from "../layout/AdminLayout";
import CustomPagination from "../layout/CustomPagination"; // Added Pagination Import

const ListOrders = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    // 1. Read structural tracking params directly from active URL address states
    const page = searchParams.get("page") || "1";
    const keyword = searchParams.get("keyword") || "";

    // 2. Initialize local input buffer state synced to the URL parameter string
    const [search, setSearch] = useState(keyword);

    // 3. Keep local text inputs accurately synchronized with direct navigation alterations
    useEffect(() => {
        setSearch(keyword);
    }, [keyword]);

    // 4. Pass the exact search parameter variables downstream to RTK queries
    const { data, isLoading, error } = useGetAdminOrdersQuery({ page, keyword });
    
    // Initialize the delete order mutation hook
    const [deleteOrder, { isLoading: isDeleteLoading, error: deleteError, isSuccess }] = useDeleteOrderMutation();

    const dispatch = useDispatch();

    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message || "Something went wrong");
            console.log("orderlist error=", error);
        }

        if (deleteError) {
            toast.error(deleteError?.data?.message || "Failed to delete order");
        }

        if (isSuccess) {
            toast.success("Order Deleted Successfully");
        }
       
    }, [error, deleteError, isSuccess, dispatch]);

    // 5. Handle manual search text dispatch safely forcing page reset indices back to 1
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (search.trim()) {
            navigate(`/admin/orders?keyword=${encodeURIComponent(search.trim())}&page=1`);
        } else {
            navigate(`/admin/orders?page=1`);
        }
    };

    // Action handler to trigger the mutation with custom confirmation toast alert
    const deleteOrderHandler = (id) => {
        toast((t) => (
            <div style={{ padding: "5px" }}>
                <p className="mb-2" style={{ fontSize: "14px", fontWeight: "600", color: "#333" }}>
                    Are you sure you want to delete this order?
                </p>
                <div className="d-flex justify-content-end gap-2 mt-3">
                    <button 
                        className="btn btn-sm btn-light"
                        style={{ border: "1px solid #ddd", padding: "4px 12px" }}
                        onClick={() => toast.dismiss(t.id)}
                    >
                        Cancel
                    </button>
                    <button 
                        className="btn btn-sm btn-danger"
                        style={{ padding: "4px 12px" }}
                        onClick={() => {
                            toast.dismiss(t.id);
                            deleteOrder(id);
                        }}
                    >
                        Delete
                    </button>
                </div>
            </div>
        ), {
            duration: Infinity,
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

    // Extract products natively from the server's clean paginated responses
    const allOrders = data?.orders || [];

    return (
        <>
        <AdminLayout>
            <MetaData title={"All Orders"} />
            <div className="container">
                <h3 className="my-4">All Orders</h3>

                {/* Search Form + Entries Layout */}
                <div className="row align-items-center mb-3">
                    {/* Total Entries tracking server metrics */}
                    <div className="col-md-3">
                        <h6 className="mb-0">
                            Total Entries: {data?.filteredOrdersCount || allOrders.length}
                        </h6>
                    </div>

                    {/* Form block encapsulation to cleanly submit searches */}
                    <div className="col-md-6">
                        <form onSubmit={handleSearchSubmit}>
                            <div className="input-group">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search orders..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                                <button className="btn btn-primary btn-sm" type="submit">
                                    <i className="fa fa-search"></i>
                                </button>
                            </div>
                        </form>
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
                                        <Link
                                            to={`/admin/update/${order?._id}`}
                                            className="btn btn-outline-primary btn-sm"
                                        >
                                            <i className="fa fa-pencil"></i>
                                        </Link>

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

                {/* Render CustomPagination below layout structure */}
                <div className="d-flex justify-content-center mt-5">
                    <CustomPagination
                        resperpage={data?.resperpage}
                        filteredProductsCount={data?.filteredOrdersCount} // Feeds count dynamically
                    />
                </div>
            </div>
        </AdminLayout>
        </>
    );
};

export default ListOrders;