import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Loader from "../layout/Loader";
import { useRegisterMutation } from "../../redux/API/AuthApi";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const [register] = useRegisterMutation();
    const { isAuthenticated } = useSelector((state) => state.user);

    // Logged-in users shouldn't see the register page
    useEffect(() => {
        if (isAuthenticated && !isSubmitting) {
            navigate("/", { replace: true });
        }
    }, [isAuthenticated, isSubmitting, navigate]);

    const submitHandler = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await register({ name, email, password }).unwrap();

            toast.success(
                response?.message ||
                    "Registration successful! Please check your email inbox to activate your account.",
                { duration: 6000 }
            );

            navigate("/login", { replace: true });
            // isSubmitting stays true so the loader stays until the page changes
        } catch (err) {
            toast.error(err?.data?.message || "Registration failed");
            setIsSubmitting(false); // only stop the loader on failure
        }
    };

    if (isSubmitting || isAuthenticated) return <Loader />;

    return (
        <div className="row wrapper">
            <div className="col-10 col-lg-5">
                <form className="shadow rounded bg-body" onSubmit={submitHandler}>
                    <h2 className="mb-4">Register</h2>

                    <div className="mb-3">
                        <label htmlFor="name_field" className="form-label">Name</label>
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

                    <div className="mb-3">
                        <label htmlFor="email_field" className="form-label">Email</label>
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

                    <div className="mb-3">
                        <label htmlFor="password_field" className="form-label">Password</label>
                        <input
                            type="password"
                            id="password_field"
                            className="form-control"
                            name="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        id="register_button"
                        type="submit"
                        className="btn w-100 py-2"
                        disabled={isSubmitting}
                    >
                        REGISTER
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Register;