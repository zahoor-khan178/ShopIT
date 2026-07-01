import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useVerifyEmailMutation } from "../../redux/API/userApi";


const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  // Call the RTK Query Mutation hook
  const [verifyEmail, { isLoading, isSuccess, isError, error }] = useVerifyEmailMutation();

  useEffect(() => {
    if (token) {
      verifyEmail(token);
    }
  }, [token, verifyEmail]);

  useEffect(() => {
    if (isSuccess) {
      // Small timeout to show the success message before redirecting
      const timeout = setTimeout(() => {
        navigate("/");
      }, 3500);

      return () => clearTimeout(timeout);
    }
  }, [isSuccess, navigate]);

  return (
    <div className="row wrapper">
      <div className="col-10 col-lg-5 text-center">
        <div className="shadow rounded bg-body p-4 my-5">
          
          {/* LOADING STATE */}
          {isLoading && (
            <div>
              <div className="spinner-border text-primary my-3" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <h3 className="my-2">Verifying your email address...</h3>
              <p className="text-muted">Please do not close or refresh this page.</p>
            </div>
          )}

          {/* ERROR STATE */}
          {isError && (
            <div>
              <div className="text-danger mb-3" style={{ fontSize: "3.5rem" }}>
                <i className="fa fa-times-circle" aria-hidden="true"></i>
              </div>
              <h3 className="text-danger mb-2">Activation Failed</h3>
              <div className="alert alert-danger my-3">
                {error?.data?.message || "Verification link has expired or is invalid."}
              </div>
              <Link to="/register" className="btn btn-primary w-100 mt-2">
                Back to Registration
              </Link>
            </div>
          )}

          {/* SUCCESS STATE */}
          {isSuccess && (
            <div>
              <div className="text-success mb-3" style={{ fontSize: "3.5rem" }}>
                <i className="fa fa-check-circle" aria-hidden="true"></i>
              </div>
              <h3 className="text-success mb-2">Account Verified!</h3>
              <p className="lead">Your account has been successfully activated.</p>
              <div className="alert alert-success my-3">
                Logging you in automatically. Redirecting to home page...
              </div>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;