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
// 1. Import useDeleteProductMutation alongside your query hook
import { useGetAdminProductsQuery, useDeleteProductMutation } from "../../redux/API/ProductApi";
import AdminLayout from "../layout/AdminLayout";

const ListProducts = () => {
    const { data, isLoading, error } = useGetAdminProductsQuery();
    
    // 2. Initialize the delete product mutation hook
    const [deleteProduct, { isLoading: isDeleteLoading, error: deleteError, isSuccess }] = useDeleteProductMutation();

    const [search, setSearch] = useState("");
    const [searchParams] = useSearchParams();
    const orderSuccess = searchParams.get("order_success");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message || "Something went wrong");
        }

        // 3. Handle error response from a deletion attempt
        if (deleteError) {
            toast.error(deleteError?.data?.message || "Failed to delete product");
        }

        // 4. Handle a successful deletion confirmation
        if (isSuccess) {
            toast.success("Product Deleted Successfully");
        }
       
    }, [error, deleteError, isSuccess, orderSuccess, dispatch, navigate]);

    // 5. Create the action handler to trigger the mutation
const deleteProductHandler = (id) => {
    // Trigger a custom toast alert
    toast((t) => (
        <span>
            <b>Are you sure you want to delete this product?</b>
            <div className="d-flex justify-content-end mt-2">
                {/* Cancel Button */}
                <button 
                    className="btn btn-sm btn-light me-2"
                    onClick={() => toast.dismiss(t.id)} // Closes the toast safely
                >
                    Cancel
                </button>
                {/* Confirm Button */}
                <button 
                    className="btn btn-sm btn-danger"
                    onClick={() => {
                        toast.dismiss(t.id); // Closes the toast
                        deleteProduct(id);   // Executes your RTK Query mutation
                    }}
                >
                    Delete
                </button>
            </div>
        </span>
    ), {
        duration: Infinity, // Keeps the alert visible until the user interacts with it
        position: 'top-center',
    });
};

    if (isLoading) return <Loader />;

    // Search across all columns
    const allproducts =
        data?.products?.filter((product) => {
            console.log("product=", product);
            const searchText = search.toLowerCase();

            const searchableData = `
      ${product?._id}
      ${product?.name}
      ${product?.stock}
    `.toLowerCase();

            return searchableData.includes(searchText);
        }) || [];

    return (
        <>
        <AdminLayout>
            <MetaData title={"All Products"} />
            <div className="container">
                <h3 className="my-4">All Products</h3>

                {/* Search + Entries + Sort */}
                <div className="row align-items-center mb-3">
                    {/* Total Entries */}
                    <div className="col-md-3">
                        <h6 className="mb-0">
                            Total Entries: {allproducts.length}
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
                            <th>Product ID</th>
                            <th>Product Name</th>
                            <th>Stock</th>
                            <th>Actions</th>
                        </tr>
                    </MDBTableHead>

                    <MDBTableBody>
                        {allproducts.length > 0 ? (
                            allproducts.map((product) => (
                                <tr key={product?._id}>
                                    <td>{product?._id}</td>
                                    <td>{product?.name?.substring(0, 20)}...</td>
                                    <td>{product?.stock}</td>
                                    <td>
                                        <Link
                                            to={`/admin/products/${product?._id}`}
                                            className="btn btn-outline-primary btn-sm"
                                        >
                                            <i className="fa fa-pencil"></i>
                                        </Link>

                                        <Link
                                            to={`/admin/products/${product?._id}/upload_images`}
                                            className="btn btn-outline-success btn-sm ms-2"
                                        >
                                            <i className="fa fa-image"></i>
                                        </Link>

                                        {/* 6. Wire the button with attributes: disabled state and click handler */}
                                        <button
                                            className="btn btn-outline-danger btn-sm ms-2"
                                            disabled={isDeleteLoading}
                                            onClick={() => deleteProductHandler(product?._id)}
                                        >
                                            <i className="fa fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center">
                                    No Products Found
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

export default ListProducts;