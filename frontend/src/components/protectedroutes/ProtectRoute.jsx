import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Loader from "../layout/Loader";

const ProtectedRoute = ({ admin, children }) => {
    const { isAuthenticated, user } = useSelector((state) => state.user);

    // If authentication is still being resolved by App.jsx, show loader
    if (isAuthenticated === undefined) {
        return <Loader />;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (admin) {
        if (!user) {
            return <Loader />;
        }

        if (user.role !== "admin") {
            return <Navigate to="/" replace />;
        }
    }

    return children;
};

export default ProtectedRoute;