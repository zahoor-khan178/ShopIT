import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MDBTable, MDBTableHead, MDBTableBody } from "mdb-react-ui-kit";
import Loader from "../layout/Loader";
import toast from "react-hot-toast";
import MetaData from "../layout/MetaData";
import AdminLayout from "../layout/AdminLayout";
import CustomPagination from "../layout/CustomPagination"; // Added Pagination Import
import { useLazyGetProductReviewsQuery, useDeleteProductReviewMutation } from "../../redux/API/ProductApi";

const ProductReviews = () => {
    const [productId, setProductId] = useState("");
    const [searchParams, setSearchParams] = useSearchParams();

    // Parse values safely from URL parameters
    const page = searchParams.get("page") || "1";
    const keyword = searchParams.get("keyword") || "";

    // Secondary sub-filter for comment keyword matching
    const [reviewKeyword, setReviewKeyword] = useState(keyword);

    // isFetching is true on the first fetch AND on every page change, keyword filter or refetch after a delete
    const [getProductReviews, { data, isFetching, error }] = useLazyGetProductReviewsQuery();
    const [deleteProductReview, { isLoading: isDeleteLoading, error: deleteError, isSuccess }] = useDeleteProductReviewMutation();

    // Sync state if keyword updates directly from URL actions
    useEffect(() => {
        setReviewKeyword(keyword);
    }, [keyword]);

    // Re-fetch automatically when page or keyword shifts, provided a Product ID is active
    useEffect(() => {
        if (productId.trim() !== "") {
            getProductReviews({ id: productId, page, keyword });
        }
    }, [page, keyword, getProductReviews,productId]);

    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message || "Something went wrong loading reviews");
        }

        if (deleteError) {
            toast.error(deleteError?.data?.message || "Failed to delete review");
        }

        if (isSuccess) {
            toast.success("Review Deleted Successfully");
            if (productId) getProductReviews({ id: productId, page, keyword });
        }
    }, [error, deleteError, isSuccess, getProductReviews, productId, page, keyword]);

    // Handles the primary product lookup action
    const submitHandler = (e) => {
        e.preventDefault();
        if (productId.trim() === "") {
            return toast.error("Please enter a valid Product ID");
        }
        // Reset query parameters upon initial product search
        setSearchParams({ page: "1", keyword: "" });
        getProductReviews({ id: productId, page: "1", keyword: "" });
    };

    // Sub-form search handler to clean sub-indexes back to 1
    const handleReviewSearchSubmit = (e) => {
        e.preventDefault();
        setSearchParams({
            page: "1",
            keyword: reviewKeyword.trim()
        });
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

    const allReviews = data?.reviews || [];

    return (
        <AdminLayout>
            <MetaData title={"Product Reviews - Admin"} />
            
            {/* Top Form: Lookup Product ID */}
            <div className="row justify-content-center my-4">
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
                            disabled={isFetching}
                        >
                            {isFetching ? "SEARCHING..." : "FETCH REVIEWS"}
                        </button>
                    </form>
                </div>
            </div>

            {/* Middle Controls: Metrics Count + Sub-Keyword Search Filtering (only if data exists) */}
            {data && (
                <div className="container mt-5">
                    <div className="row align-items-center mb-3">
                        <div className="col-md-4">
                            <h6 className="mb-0 fw-bold">
                                Total Matching Reviews: {data?.filteredReviewsCount || 0}
                            </h6>
                        </div>
                        <div className="col-md-6">
                            <form onSubmit={handleReviewSearchSubmit}>
                                <div className="input-group">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Filter by comment content..."
                                        value={reviewKeyword}
                                        onChange={(e) => setReviewKeyword(e.target.value)}
                                    />
                                    <button className="btn btn-primary btn-sm" type="submit">
                                        <i className="fa fa-search"></i>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {isFetching ? (
                <Loader />
            ) : (
                <>
                    <div className="container mt-2">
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
                                {allReviews.length > 0 ? (
                                    allReviews.map((review) => (
                                        <tr key={review?._id}>
                                            <td style={{ fontSize: "13px" }}>{review?._id}</td>
                                            <td>{review?.user?.name || "Anonymous"}</td>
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
                                            {data ? "No Reviews Found Matching Search Criteria" : "Provide a valid Product ID above to begin review audit"}
                                        </td>
                                    </tr>
                                )}
                            </MDBTableBody>
                        </MDBTable>

                        {/* Pagination controls rendering layout footer */}
                        {allReviews.length > 0 && (
                            <div className="d-flex justify-content-center mt-4">
                                <CustomPagination
                                    resperpage={data?.resperpage}
                                    filteredProductsCount={data?.filteredReviewsCount}
                                />
                            </div>
                        )}
                    </div>
                </>
            )}
        </AdminLayout>
    );
};

export default ProductReviews;
