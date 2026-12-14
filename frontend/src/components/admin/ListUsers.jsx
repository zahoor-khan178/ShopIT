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
import { useGetAdminUsersQuery, useDeleteUserMutation } from "../../redux/API/userApi";
import AdminLayout from "../layout/AdminLayout";
import CustomPagination from "../layout/CustomPagination"; 

const ListUsers = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    // 1. Parse active dynamic parameters out from active address bar parameters
    const page = searchParams.get("page") || "1";
    const keyword = searchParams.get("keyword") || "";

    // 2. Sync buffered local input strings with parameters
    const [search, setSearch] = useState(keyword);

    useEffect(() => {
        setSearch(keyword);
    }, [keyword]);

    // 3. Dispatch structured parameters downstream directly into RTK Query structures
    // isFetching is true on the first load AND on every search, page change or refetch after a delete
    const { data, isFetching, error } = useGetAdminUsersQuery({ page, keyword });
    
    // Initialize the delete user mutation hook
    const [deleteUser, { isLoading: isDeleteLoading, error: deleteError, isSuccess }] = useDeleteUserMutation();

    const dispatch = useDispatch();

    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message || "Something went wrong");
        }

        if (deleteError) {
            toast.error(deleteError?.data?.message || "Failed to delete user");
        }

        if (isSuccess) {
            toast.success("User Deleted Successfully");
        }
       
    }, [error, deleteError, isSuccess, dispatch]);

    // 4. Explicit Form submit handler redirecting URL conditions while resetting indices back to 1
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (search.trim()) {
            navigate(`/admin/users?keyword=${encodeURIComponent(search.trim())}&page=1`);
        } else {
            navigate(`/admin/users?page=1`);
        }
    };

    // Action handler to trigger the deletion mutation with a custom confirmation toast alert
    const deleteUserHandler = (id) => {
        toast((t) => (
            <div style={{ padding: "5px" }}>
                <p className="mb-2" style={{ fontSize: "14px", fontWeight: "600", color: "#333" }}>
                    Are you sure you want to delete this user account?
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
                            deleteUser(id);      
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

    // Read paginated values from data payload safely
    const allUsers = data?.users || [];

    return (
        <>
        <AdminLayout>
            <MetaData title={"All Users - Admin"} />
            <div className="container">
                <h3 className="my-4">All Users</h3>

                {/* Search Form + Entries Metrics UI Layout Row - Added gy-2 for seamless mobile spacing */}
                <div className="row align-items-center mb-3 gy-2">
                    {/* Total Entries */}
                    <div className="col-md-3">
                        <h6 className="mb-0">
                            Total Entries: {data?.filteredUsersCount || allUsers.length}
                        </h6>
                    </div>

                    {/* Search Field packaged into Form blocks */}
                    <div className="col-md-6">
                        <form onSubmit={handleSearchSubmit}>
                            <div className="input-group">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search by name, email, ID..."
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
                                    <th>User ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Actions</th>
                                </tr>
                            </MDBTableHead>

                            <MDBTableBody>
                                {allUsers.length > 0 ? (
                                    allUsers.map((user) => (
                                        <tr key={user?._id}>
                                            {/* Prevent continuous unspaced text lines from breaking mobile table responsive flows */}
                                            <td style={{ wordBreak: "break-all", minWidth: "150px", fontSize: "13px" }}>
                                                {user?._id}
                                            </td>
                                            <td>{user?.name}</td>
                                            <td style={{ wordBreak: "break-word" }}>{user?.email}</td>
                                            <td>
                                                <span className={
                                                    user?.role?.toLowerCase() === "admin" 
                                                        ? "text-danger fw-bold" 
                                                        : "text-primary fw-bold"
                                                }>
                                                    {user?.role?.toUpperCase()}
                                                </span>
                                            </td>
                                            <td>
                                                {/* FIX: Locks administrative edit and delete actions side-by-side cleanly */}
                                                <div className="d-flex flex-nowrap gap-2">
                                                    <Link
                                                        to={`/admin/users/${user?._id}`}
                                                        className="btn btn-outline-primary btn-sm"
                                                    >
                                                        <i className="fa fa-pencil"></i>
                                                    </Link>

                                                    <button
                                                        className="btn btn-outline-danger btn-sm"
                                                        disabled={isDeleteLoading}
                                                        onClick={() => deleteUserHandler(user?._id)}
                                                    >
                                                        <i className="fa fa-trash"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center text-muted py-3">
                                            No Users Found
                                        </td>
                                    </tr>
                                )}
                            </MDBTableBody>
                        </MDBTable>

                        {/* Render CustomPagination under administrative user lists */}
                        <div className="d-flex justify-content-center mt-5">
                            <CustomPagination
                                resperpage={data?.resperpage}
                                filteredProductsCount={data?.filteredUsersCount}
                            />
                        </div>
                    </>
                )}
            </div>
        </AdminLayout>
        </>
    );
};

export default ListUsers;
