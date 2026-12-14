// frontend/src/components/admin/UpdateUser.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../layout/Loader";
import toast from "react-hot-toast";
import MetaData from "../layout/MetaData";
import AdminLayout from "../layout/AdminLayout";
import { useGetUserDetailsQuery, useUpdateUserMutation } from "../../redux/API/userApi";

const UpdateUser = () => {
    const params = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");

    // Fetch single user details using route URL parameters
    // isFetching is true on the first load AND whenever the user details are refetched
    const { data, isFetching, error } = useGetUserDetailsQuery(params?.id);

    // Initialize the update user mutation hook
    const [updateUser, { isLoading: isUpdateLoading, error: updateError, isSuccess }] = useUpdateUserMutation();

    useEffect(() => {
        // Pre-fill fields once data is fetched successfully
        if (data?.user) {
            setName(data?.user?.name || "");
            setEmail(data?.user?.email || "");
            setRole(data?.user?.role || "");
        }

        if (error) {
            toast.error(error?.data?.message || "Something went wrong loading user details");
        }

        if (updateError) {
            toast.error(updateError?.data?.message || "Failed to update profile");
        }

        if (isSuccess) {
            toast.success("User Updated Successfully");
            navigate("/admin/users"); // Redirect back to list view on completion
        }
    }, [data, error, updateError, isSuccess, navigate]);

    const submitHandler = (e) => {
        e.preventDefault();

        const userData = {
            name,
            email,
            role,
        };

        // Fire RTK query request containing target ID and form payload
        updateUser({ id: params?.id, body: userData });
    };

    // Keep the admin layout visible while the user details load
    if (isFetching) {
        return (
            <AdminLayout>
                <MetaData title={"Update User - Admin"} />
                <Loader />
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <MetaData title={"Update User - Admin"} />
            
            <div className="row wrapper d-flex justify-content-center align-items-center min-vh-100">
                <div className="col-10 col-lg-8">
                    <form className="shadow-lg p-5 rounded bg-white" onSubmit={submitHandler}>
                        <h2 className="mb-4 text-center">Update User</h2>

                        {/* Name Input */}
                        <div className="mb-3">
                            <label htmlFor="name_field" className="form-label fw-bold">Name</label>
                            <input
                                type="text"
                                id="name_field"
                                className="form-control"
                                name="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        {/* Email Input */}
                        <div className="mb-3">
                            <label htmlFor="email_field" className="form-label fw-bold">Email</label>
                            <input
                                type="email"
                                id="email_field"
                                className="form-control"
                                name="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        {/* Role Select Dropdown */}
                        <div className="mb-4">
                            <label htmlFor="role_field" className="form-label fw-bold">Role</label>
                            <select 
                                id="role_field" 
                                className="form-select" 
                                name="role" 
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                required
                            >
                                <option value="user">user</option>
                                <option value="admin">admin</option>
                            </select>
                        </div>

                        {/* Submission Action Control Button */}
                        <button 
                            type="submit" 
                            className="btn update-btn w-100 py-2 text-white fw-bold"
                            style={{ backgroundColor: "#fa9c23", border: "none" }}
                            disabled={isUpdateLoading}
                        >
                            {isUpdateLoading ? "Updating..." : "Update"}
                        </button>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
};

export default UpdateUser;
