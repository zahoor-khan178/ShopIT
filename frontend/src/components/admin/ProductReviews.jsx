import { useEffect, useState } from "react";
import { MDBTable, MDBTableHead, MDBTableBody } from "mdb-react-ui-kit";
import Loader from "../layout/Loader";
import toast from "react-hot-toast";
import MetaData from "../layout/MetaData";
import AdminLayout from "../layout/AdminLayout";
// FIX: Changed import path from 'productApi' to 'ProductApi' to match disk case sensitivity
import { useLazyGetProductReviewsQuery, useDeleteProductReviewMutation } from "../../redux/API/ProductApi";

const ProductReviews = () => {
    const [productId, setProductId] = useState("");

    const [getProductReviews, { data, isLoading, error }] = useLazyGetProductReviewsQuery();
    const [deleteProductReview, { isLoading: isDeleteLoading, error: deleteError, isSuccess }] = useDeleteProductReviewMutation();

    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message || "Something went wrong loading reviews");
        }

        if (deleteError) {
            toast.error(deleteError?.data?.message || "Failed to delete review");
        }

        if (isSuccess) {
            toast.success("Review Deleted Successfully");
            if (productId) getProductReviews(productId);
        }
    }, [error, deleteError, isSuccess, getProductReviews, productId]);

    const submitHandler = (e) => {
        e.preventDefault();
        if (productId.trim() === "") {
            return toast.error("Please enter a valid Product ID");
        }
        getProductReviews(productId);
    };

    const deleteReviewHandler = (reviewId) => {
        toast((t) => (
            <div style={{ padding: "5px" }}>
                <p className="mb-2" style={{ fontSize: "14px", fontWeight: "600", color: "#333" }}>
                    Are you sure you want to delete this review?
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
                            // Passes structured parameters to match RTK setup
                            deleteProductReview({ productId, id: reviewId });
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

    return (
        <AdminLayout>
            <MetaData title={"Product Reviews - Admin"} />
            
            <div className="row justify-content-center my-5">
                <div className="col-12 col-md-6">
                    <form className="shadow p-4 rounded bg-white" onSubmit={submitHandler}>
                        <div className="mb-3">
                            <label htmlFor="productId_field" className="form-label fw-bold">
                                Enter Product ID
                            </label>
                            <input
                                type="text"
                                id="productId_field"
                                className="form-control"
                                value={productId}
                                onChange={(e) => setProductId(e.target.value)}
                                placeholder="e.g. 64b8f037ac19d80012bc4f92"
                                required
                            />
                        </div>

                        <button
                            id="search_button"
                            type="submit"
                            className="btn btn-primary w-100 py-2 text-white fw-bold"
                            style={{ backgroundColor: "#fa9c23", border: "none" }}
                            disabled={isLoading}
                        >
                            {isLoading ? "SEARCHING..." : "SEARCH"}
                        </button>
                    </form>
                </div>
            </div>

            {isLoading ? (
                <Loader />
            ) : (
                <>
                    {data?.reviews && (
                        <h5 className="mt-4 text-center">
                            Total Reviews found: <b>{data?.reviews?.length || 0}</b>
                        </h5>
                    )}

                    <div className="container mt-4">
                        <MDBTable bordered striped hover responsive>
                            <MDBTableHead>
                                <tr>
                                    <th>Review ID</th>
                                    <th>User</th>
                                    <th>Rating</th>
                                    <th>Comment</th>
                                    <th>Actions</th>
                                </tr>
                            </MDBTableHead>
                            <MDBTableBody>
                                {data?.reviews && data?.reviews.length > 0 ? (
                                    data.reviews.map((review) => (
                                        <tr key={review?._id}>
                                            <td style={{ fontSize: "13px" }}>{review?._id}</td>
                                            <td>{review?.user?.name}</td>
                                            <td>
                                                <span className="text-warning fw-bold">
                                                    {review?.ratings} <i className="fa fa-star"></i>
                                                </span>
                                            </td>
                                            <td>{review?.comment}</td>
                                            <td>
                                                <button
                                                    className="btn btn-outline-danger btn-sm"
                                                    disabled={isDeleteLoading}
                                                    onClick={() => deleteReviewHandler(review?._id)}
                                                >
                                                    <i className="fa fa-trash"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center text-muted py-3">
                                            {data ? "No Reviews Found for this Product" : "Search for a Product ID to view user reviews"}
                                        </td>
                                    </tr>
                                )}
                            </MDBTableBody>
                        </MDBTable>
                    </div>
                </>
            )}
        </AdminLayout>
    );
};

export default ProductReviews;