import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import UserLayout from "../layout/UserLayout";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useUpdatePasswordMutation } from "../../redux/API/userApi";



const UpdatePassword = () => {

    const {  isAuthenticated } = useSelector((state) => state.user);

    const [password, setPassword] = useState("");
    const [oldpassword, setoldPassword] = useState("");

    const navigate = useNavigate();



    const [updatePassword, { isLoading, isSuccess }] =
        useUpdatePasswordMutation();





    useEffect(() => {


        if (isSuccess) {
            toast.success("Password updated successfully");
            navigate("/me/profile", { replace: true });
        }
    }, [isSuccess, navigate]);


      if (!isAuthenticated) return null;

    const submitHandler = async (e) => {
        e.preventDefault();

        try {
            await updatePassword({ oldPassword: oldpassword, password }).unwrap();
        } catch (err) {
            toast.error(
                err?.data?.message ||
                err?.error ||
                "Failed to update profile"
            );
        }
    };

    return (
        <UserLayout>
            <div className="row wrapper">
                <div className="col-10 col-lg-8">
                    <form className="shadow rounded bg-body" onSubmit={submitHandler}>
                        <h2 className="mb-4">Update Password</h2>
                        <div className="mb-3">
                            <label htmlFor="old_password_field" className="form-label">
                                Old Password
                            </label>
                            <input
                                type="password"
                                id="old_password_field"
                                className="form-control"
                                value={oldpassword}
                                onChange={(e) => setoldPassword(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="new_password_field" className="form-label">
                                New Password
                            </label>
                            <input
                                type="password"
                                id="new_password_field"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button type="submit" className="btn update-btn w-100" disabled={isLoading}>
                            {isLoading ? "updating password..." : "Update Password"}
                        </button>
                    </form>
                </div>
            </div>
        </UserLayout>

    )
};


export default UpdatePassword;