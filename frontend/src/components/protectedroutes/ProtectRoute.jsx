import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useGetMeQuery } from "../../redux/API/userApi";
import Loader from "../layout/Loader";

const ProtectedRoute = ({ admin, children }) => {

    const { isAuthenticated, user } = useSelector(
        (state) => state.user
    );

    const { isLoading } = useGetMeQuery();

    if (isLoading) {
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