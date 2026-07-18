import Search from "./Search";
import { useGetMeQuery } from "../../redux/API/userApi";
import { useLogoutMutation } from "../../redux/API/AuthApi";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
    const { isLoading } = useGetMeQuery();
    const [logout] = useLogoutMutation();
    const navigate = useNavigate();

    const logoutHandler = async () => {
        await logout().unwrap();
        navigate("/login");
    };

    const { user } = useSelector((state) => state.user);
    const { cartItems } = useSelector((state) => state.cart);

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-2 fixed-top">
            <div className="container-fluid">
                
                {/* Logo - Always visible */}
                <Link className="navbar-brand me-3" to="/">
                    <img
                        src="/images/shopit_logo.png"
                        alt="ShopIT Logo"
                        style={{ height: "45px" }}
                    />
                </Link>

                {/* Mobile Toggle Button */}
                <button
                    className="navbar-dark navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Collapsible Content Wrapper */}
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    {/* Changed row layout to a flexible justify-content utility */}
                    <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center w-100 gap-3 mt-3 mt-lg-0">
                        
                        {/* Navigation Links (Left Side) */}
                        <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-3 gap-lg-4 flex-shrink-0">
                            <Link
                                to="/"
                                id="home_button"
                                className="text-decoration-none text-white fs-6 fs-lg-6"
                            >
                                Home
                            </Link>

                            <Link
                                to="/cart"
                                className="d-flex align-items-center text-decoration-none"
                            >
                                <span id="cart" className="text-white">Cart</span>
                                <span id="cart_count" className="ms-2">
                                    {cartItems?.length || 0}
                                </span>
                            </Link>
                        </div>

                        {/* Search Bar (Centered and enlarged on Large Screens) */}
                        {/* mx-lg-auto perfectly centers it; style max-width makes it wider on desktop */}
                        <div className="w-100 mx-lg-auto px-lg-5" style={{ maxWidth: "650px" }}>
                            <Search />
                        </div>

                        {/* User Action / Login (Right Side) */}
                        <div className="d-flex justify-content-start justify-content-lg-end align-items-center flex-shrink-0">
                            {user ? (
                                <div className="dropdown">
                                    <button
                                        className="btn dropdown-toggle text-white d-flex align-items-center p-0"
                                        type="button"
                                        id="dropDownMenuButton"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        <figure className="avatar avatar-nav mb-0 me-2">
                                            <img
                                                src={user?.avatar?.url || "/images/default_avatar.jpg"}
                                                alt="User Avatar"
                                                className="rounded-circle"
                                            />
                                        </figure>
                                        <span>{user.name}</span>
                                    </button>

                                    <div
                                        className="dropdown-menu dropdown-menu-end"
                                        aria-labelledby="dropDownMenuButton"
                                    >
                                        {user?.role === "admin" && (
                                            <Link className="dropdown-item" to="/admin/dashboard">
                                                Dashboard
                                            </Link>
                                        )}
                                        <Link className="dropdown-item" to="/me/order">
                                            Orders
                                        </Link>
                                        <Link className="dropdown-item" to="/me/profile">
                                            Profile
                                        </Link>
                                        <Link
                                            className="dropdown-item text-danger"
                                            to="/"
                                            onClick={logoutHandler}
                                        >
                                            Logout
                                        </Link>
                                    </div>
                                </div>
                            ) : (
                                !isLoading && (
                                    <Link
                                        to="/login"
                                        className="btn btn-sm text-white px-4"
                                        id="login_btn"
                                    >
                                        Login
                                    </Link>
                                )
                            )}
                        </div>

                    </div>
                </div>

            </div>
        </nav>
    );
};

export default Header;