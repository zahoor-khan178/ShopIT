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
        <nav className="navbar navbar-expand-lg">
            <div className="container-fluid">

                {/* Left Section */}
                <div className="col-lg-4 d-flex align-items-center gap-4">

                    <Link className="navbar-brand m-0">
                        <img
                            src="/images/shopit_logo.png"
                            alt="ShopIT Logo"
                            style={{ height: "45px" }}
                        />
                    </Link>

                    <Link
                        to="/"
                        id="home_button"
                        className="text-decoration-none text-white"
                    >
                        Home
                    </Link>

                    <Link
                        to="/cart"
                        className="d-flex align-items-center text-decoration-none"
                    >
                        <span id="cart">Cart</span>

                        <span
                            id="cart_count"
                            className="ms-2"
                        >
                            {cartItems?.length}
                        </span>
                    </Link>

                </div>

                {/* Center Section */}
                <div className="col-lg-5">
                    <Search />
                </div>

                {/* Right Section */}
                <div className="col-lg-3 d-flex justify-content-end align-items-center">

                    {user ? (
                        <div className="dropdown">
                            <button
                                className="btn dropdown-toggle text-white d-flex align-items-center"
                                type="button"
                                id="dropDownMenuButton"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                <figure className="avatar avatar-nav mb-0">
                                    <img
                                        src={
                                            user?.avatar?.url ||
                                            "/images/default_avatar.jpg"
                                        }
                                        alt="User Avatar"
                                        className="rounded-circle"
                                    />
                                </figure>

                                <span className="ms-2">
                                    {user.name}
                                </span>
                            </button>

                            <div
                                className="dropdown-menu dropdown-menu-end"
                                aria-labelledby="dropDownMenuButton"
                            >
                                {user?.role === "admin" && (
                                    <Link
                                        className="dropdown-item"
                                        to="/admin/dashboard"
                                    >
                                        Dashboard
                                    </Link>
                                )}

                                <Link
                                    className="dropdown-item"
                                    to="/me/order"
                                >
                                    Orders
                                </Link>

                                <Link
                                    className="dropdown-item"
                                    to="/me/profile"
                                >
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
                                className="btn btn-sm"
                                id="login_btn"
                            >
                                Login
                            </Link>
                        )
                    )}

                </div>

            </div>
        </nav>
    );
};

export default Header;