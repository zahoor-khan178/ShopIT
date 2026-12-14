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
import { useGetAdminProductsQuery, useDeleteProductMutation } from "../../redux/API/ProductApi";
import AdminLayout from "../layout/AdminLayout";
import CustomPagination from "../layout/CustomPagination";

const ListProducts = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    // 1. Read parameters directly from the active address bar URL state
    const page = Number(searchParams.get("page")) || 1;
    const keyword = searchParams.get("keyword") || "";

    // 2. Initialize local input buffer state synced to the URL parameter string
    const [search, setSearch] = useState(keyword);

    // 3. Feed the exact processed URL sync variables into the RTK Query hook
    // isFetching is true on the first load AND on every search, page change or refetch after a delete
    const { data, isFetching, error, refetch } = useGetAdminProductsQuery({ page, keyword });
    
    // Initialize the delete product mutation hook
    const [deleteProduct, { isLoading: isDeleteLoading, error: deleteError, isSuccess }] = useDeleteProductMutation();

    const orderSuccess = searchParams.get("order_success");
    const dispatch = useDispatch();

    // 4. Force a refetch whenever page or keyword parameters update in the address bar
    useEffect(() => {
        refetch();
    }, [page, keyword, refetch]);

    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message || "Something went wrong");
        }

        if (deleteError) {
            toast.error(deleteError?.data?.message || "Failed to delete product");
        }

        if (isSuccess) {
            toast.success("Product Deleted Successfully");
        }
       
    }, [error, deleteError, isSuccess, orderSuccess, dispatch]);

    // 5. Handle form/input search dispatch natively to avoid data clipping on paging shifts
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (search.trim()) {
            navigate(`/admin/products?keyword=${search}&page=1`);
        } else {
            navigate(`/admin/products?page=1`);
        }
    };

    // Create the action handler to trigger the mutation
    const deleteProductHandler = (id) => {
        toast((t) => (
            <span>
                <b>Are you sure you want to delete this product?</b>
                <div className="d-flex justify-content-end mt-2">
                    <button 
                        className="btn btn-sm btn-light me-2"
                        onClick={() => toast.dismiss(t.id)}
                    >
                        Cancel
                    </button>
                    <button 
                        className="btn btn-sm btn-danger"
                        onClick={() => {
                            toast.dismiss(t.id);
                            deleteProduct(id);
                        }}
                    >
                        Delete
                    </button>
                </div>
            </span>
        ), {
            duration: Infinity,
            position: 'top-center',
        });
    };

    const allproducts = data?.products || [];

    return (
        <>
        <AdminLayout>
            <MetaData title={"All Products"} />
            <div className="container">
                <h3 className="my-4">All Products</h3>

                {/* Search Form + Entries Layout - Added gy-2 for clean vertical mobile stacking */}
                <div className="row align-items-center mb-3 gy-2">
                    {/* Total Entries */}
                    <div className="col-md-3">
                        <h6 className="mb-0">
                            Total Entries: {data?.filteredProductsCount || allproducts.length}
                        </h6>
                    </div>

                    {/* Search Field inside form block to handle key triggers clean */}
                    <div className="col-md-6">
                        <form onSubmit={handleSearchSubmit}>
                            <div className="input-group">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search products..."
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

                {/* Loader replaces only the table and pagination, so the admin sidebar and search bar stay in place */}
                {isFetching ? (
                    <Loader />
                ) : (
                    <>
                        <MDBTable bordered striped hover responsive className="align-middle">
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
                                            {/* Prevent continuous ID hash string from stretching out the row layout */}
                                            <td style={{ wordBreak: "break-all", minWidth: "150px" }}>
                                                {product?._id}
                                            </td>
                                            <td>{product?.name?.substring(0, 20)}...</td>
                                            <td>{product?.stock}</td>
                                            <td>
                                                {/* FIX: Forces edit, image upload, and delete icons to layout inline horizontally */}
                                                <div className="d-flex flex-nowrap gap-2">
                                                    <Link
                                                        to={`/admin/products/${product?._id}`}
                                                        className="btn btn-outline-primary btn-sm"
                                                    >
                                                        <i className="fa fa-pencil"></i>
                                                    </Link>

                                                    <Link
                                                        to={`/admin/products/${product?._id}/upload_images`}
                                                        className="btn btn-outline-success btn-sm"
                                                    >
                                                        <i className="fa fa-image"></i>
                                                    </Link>

                                                    <button
                                                        className="btn btn-outline-danger btn-sm"
                                                        disabled={isDeleteLoading}
                                                        onClick={() => deleteProductHandler(product?._id)}
                                                    >
                                                        <i className="fa fa-trash"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="text-center text-muted py-3">
                                            No Products Found
                                        </td>
                                    </tr>
                                )}
                            </MDBTableBody>
                        </MDBTable>

                        {/* Render CustomPagination component */}
                        <div className="d-flex justify-content-center mt-5">
                            <CustomPagination
                                resperpage={data?.resperpage}
                                filteredProductsCount={data?.filteredProductsCount}
                            />
                        </div>
                    </>
                )}
            </div>
        </AdminLayout>
        </>
    );
};

export default ListProducts;
