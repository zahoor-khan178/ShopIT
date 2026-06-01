import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useGetMeQuery } from "../../redux/API/userApi";
import Loader from "../layout/Loader";

const ProtectedRoute = ({ children }) => {

    const { isAuthenticated } = useSelector((state) => state.user);

    const { isLoading } = useGetMeQuery();

    // Wait until authentication check completes
    if (isLoading) {
        return <Loader />;
    }

    // Redirect unauthenticated users
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;