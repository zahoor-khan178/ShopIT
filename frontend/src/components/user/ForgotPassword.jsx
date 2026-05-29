import { useEffect, useState } from "react";
import { useForgotPasswordMutation } from "../../redux/API/userApi";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
// import Loader from "../layout/Loader";
import toast from "react-hot-toast";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const navigate = useNavigate();
    const [forgotPassword, { isLoading }] = useForgotPasswordMutation();
    const { isAuthenticated } = useSelector((state) => state.user);

    useEffect(() => {
        if (isAuthenticated) {
            navigate("/", { replace: true });
        }
    }, [isAuthenticated, navigate]);

    // if (isLoading) return <Loader />;
    if (isAuthenticated) return null;

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            await forgotPassword({ email }).unwrap();
            toast.success("Email sent! Please check your inbox.");
            setEmail("");
        } catch (err) {
            toast.error(err?.data?.message || "Email request failed.");
        }
    };

    return (
        <div className="row wrapper">
            <div className="col-10 col-lg-5">
                <form className="shadow rounded bg-body" onSubmit={submitHandler}>
                    <h2 className="mb-4">Forgot Password</h2>
                    <div className="mt-3">
                        <label htmlFor="email_field" className="form-label">Enter Email</label>
                        <input
                            type="email"
                            id="email_field"
                            className="form-control"
                            name="email"
                            value={email}
                            disabled={isLoading} // Disable input while sending
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        id="forgot_password_button"
                        type="submit"
                        className="btn w-100 py-2 mt-4"
                        disabled={isLoading}
                    >
                        {isLoading ? "Sending email..." : "Send Email"}
                    </button>
                </form>
            </div>
        </div>
    );
};


export default ForgotPassword;