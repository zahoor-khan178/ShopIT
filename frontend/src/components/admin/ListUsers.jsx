// frontend/src/components/admin/ListUsers.jsx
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
// Imported hooks updated for Admin Users
import { useGetAdminUsersQuery, useDeleteUserMutation } from "../../redux/API/userApi";
import AdminLayout from "../layout/AdminLayout";

const ListUsers = () => {
    const { data, isLoading, error } = useGetAdminUsersQuery();
    
    // Initialize the delete user mutation hook
    const [deleteUser, { isLoading: isDeleteLoading, error: deleteError, isSuccess }] = useDeleteUserMutation();

    const [search, setSearch] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message || "Something went wrong");
        }

        // Handle error response from a deletion attempt
        if (deleteError) {
            toast.error(deleteError?.data?.message || "Failed to delete user");
        }

        // Handle a successful deletion confirmation
        if (isSuccess) {
            toast.success("User Deleted Successfully");
        }
       
    }, [error, deleteError, isSuccess, dispatch, navigate]);

    // Action handler to trigger the deletion mutation with a custom confirmation toast alert
    const deleteUserHandler = (id) => {
        toast((t) => (
            <div style={{ padding: "5px" }}>
                <p className="mb-2" style={{ fontSize: "14px", fontWeight: "600", color: "#333" }}>
                    Are you sure you want to delete this user account?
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
                            deleteUser(id);      // Fires the RTK Query mutation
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

    // Filter across User ID, Name, Email, and Role
    const allUsers =
        data?.users?.filter((user) => {
            const searchText = search.toLowerCase();

            const searchableData = `
                ${user?._id}
                ${user?.name}
                ${user?.email}
                ${user?.role}
            `.toLowerCase();

            return searchableData.includes(searchText);
        }) || [];

    return (
        <>
        <AdminLayout>
            <MetaData title={"All Users - Admin"} />
            <div className="container">
                <h3 className="my-4">All Users</h3>

                {/* Search + Entries */}
                <div className="row align-items-center mb-3">
                    {/* Total Entries */}
                    <div className="col-md-3">
                        <h6 className="mb-0">
                            Total Entries: {allUsers.length}
                        </h6>
                    </div>

                    {/* Search Field */}
                    <div className="col-md-6">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by ID, name, email or role..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <MDBTable bordered striped hover responsive>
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
                                    <td style={{ fontSize: "13px" }}>{user?._id}</td>
                                    <td>{user?.name}</td>
                                    <td>{user?.email}</td>
                                    <td>
                                        <span className={
                                            user?.role?.toLowerCase() === "admin" 
                                                ? "text-danger fw-bold" 
                                                : "text-primary"
                                        }>
                                            {user?.role?.toUpperCase()}
                                        </span>
                                    </td>
                                    <td>
                                        {/* Edit User/Role Route */}
                                        <Link
                                            to={`/admin/users/${user?._id}`}
                                            className="btn btn-outline-primary btn-sm"
                                        >
                                            <i className="fa fa-pencil"></i>
                                        </Link>

                                        {/* Delete User Action Button with Confirmation */}
                                        <button
                                            className="btn btn-outline-danger btn-sm ms-2"
                                            disabled={isDeleteLoading}
                                            onClick={() => deleteUserHandler(user?._id)}
                                        >
                                            <i className="fa fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center">
                                    No Users Found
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

export default ListUsers;