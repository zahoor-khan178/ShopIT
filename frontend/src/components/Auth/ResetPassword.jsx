import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom"; 
import { useResetPasswordMutation } from '../../redux/API/userApi';


const ResetPassword = () => {

    const [password, setPassword]=useState("");
    const [confirmPassword, setConfirmPassword]=useState("");

    const navigate = useNavigate();

    const params=useParams();

    const [resetPassword,{isLoading}]=useResetPasswordMutation();

    const { isAuthenticated } = useSelector((state) => state.user);
    
        useEffect(() => {
            if (isAuthenticated) {
                navigate("/", { replace: true });
            }
        }, [isAuthenticated, navigate]);
    
     
        if (isAuthenticated) return null;
    
        const submitHandler = async (e) => {

            e.preventDefault();

            if(password!==confirmPassword)
            {
                return toast.error("passwords do not match. please try again")
            }

            const data={password,confirmPassword};
            try {
                await resetPassword({ token:params?.token, body:data }).unwrap();
                toast.success("password reset successfully");
                navigate("/login");
            } catch (err) {
                toast.error(err?.data?.message || "password update failed.");
            }
        };

    return (

        <div className="row wrapper">
            <div className="col-10 col-lg-5">
                <form
                    className="shadow rounded bg-body"
                    onSubmit={submitHandler}
                >
                    <h2 className="mb-4">New Password</h2>

                    <div className="mb-3">
                        <label htmlFor="password_field" className="form-label">Password</label>
                        <input
                            type="password"
                            id="password_field"
                            className="form-control"
                            name="password"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="confirm_password_field" className="form-label"
                        >Confirm Password</label
                        >
                        <input
                            type="password"
                            id="confirm_password_field"
                            className="form-control"
                            name="confirm_password"
                            value={confirmPassword}
                            onChange={(e)=>setConfirmPassword(e.target.value)}
                        />
                    </div>

                    <button id="new_password_button" type="submit" className="btn w-100 py-2" disabled={isLoading}>
                       {isLoading ? "reseting password..." : "Set Password"} 
                    </button>
                </form>
            </div>
        </div>
    )
};


export default ResetPassword;