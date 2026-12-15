import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import Loader from "../layout/Loader"; // uncomment this
import { useLoginMutation } from "../../redux/API/AuthApi";
import { useGetMeQuery } from "../../redux/API/userApi";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false); // covers login + refetch
  const navigate = useNavigate();

  const { refetch } = useGetMeQuery();
  const [login] = useLoginMutation();
  const { isAuthenticated } = useSelector((state) => state.user);

  // Only for users who are already logged in and open /login directly
  useEffect(() => {
    if (isAuthenticated && !isSubmitting) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, isSubmitting, navigate]);

  const submitHandler = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await login({ email, password }).unwrap();
      await refetch().unwrap(); // wait until user data is fully loaded
      toast.success("Logged in successfully");
      navigate("/", { replace: true });
      // don't reset isSubmitting here, the page unmounts and the loader stays until then
    } catch (err) {
      console.log("LOGIN ERROR:", err);
      toast.error(err?.data?.message || "Login failed");
      setIsSubmitting(false); // only stop the loader on failure
    }
  };

  // Show the loader during login/refetch AND while redirecting (instead of returning null)
  if (isSubmitting || isAuthenticated) return <Loader />;

  return (
    <div className="row wrapper">
      <div className="col-10 col-lg-5">
        <form className="shadow rounded bg-body" onSubmit={submitHandler}>
          <h2 className="mb-4">Login</h2>

          <div className="mb-3">
            <label htmlFor="email_field" className="form-label">Email</label>
            <input
              type="email"
              id="email_field"
              className="form-control"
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Link to="/password/forgot" className="float-end mb-4">Forgot Password?</Link>

          <button id="login_button" type="submit" className="btn w-100 py-2" disabled={isSubmitting}>
            LOGIN
          </button>

          <div className="my-3">
            <Link to="/register" className="float-end">New User?</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;