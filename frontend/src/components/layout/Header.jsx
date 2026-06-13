import Search from "./Search";
import { useGetMeQuery } from "../../redux/API/userApi"
import { useLogoutMutation } from "../../redux/API/AuthApi"
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";




const Header = () => {








    const { isLoading } = useGetMeQuery();
    const [logout] = useLogoutMutation();
    const navigate = useNavigate();

    const logoutHandler = async () => {

        await logout().unwrap();
        navigate("/login");
    }



    const { user } = useSelector((state) => state.user);
    const { cartItems } = useSelector((state) => state.cart);


    return (

        <nav className="navbar row">
            <div className="col-12 col-md-3 ps-5">
                <div className="navbar-brand">
                    <Link to="/">
                        <img src="/images/shopit_logo.png" alt="ShopIT Logo" />
                    </Link>
                </div>
            </div>
            <div className="col-12 col-md-6 mt-2 mt-md-0">
                <Search />
            </div>

            <div className="  col-12 col-md-3 mt-2 mt-md-0 d-flex align-items-center justify-content-start">


                <Link to="/cart" className="ms-2 d-inline-flex align-items-center" style={{ textDecoration: "none" }}>
                    <span id="cart" className="ms-3"> Cart </span>
                    <span className="ms-2" id="cart_count">{cartItems?.length}</span>
                </Link>


                {user ? <div className="ms-2 dropdown">
                    <button
                        className="btn dropdown-toggle text-white d-flex align-items-center"
                        type="button"
                        id="dropDownMenuButton"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                        <figure className="avatar avatar-nav mb-0"> {/* added mb-0 to keep alignment clean */}
                            <img
                                src={user?.avatar?.url || "/images/default_avatar.jpg"}
                                alt="User Avatar"
                                className="rounded-circle"
                            />
                        </figure>
                        <span className="ms-1">{user.name}</span>
                    </button>
                    <div className="dropdown-menu" aria-labelledby="dropDownMenuButton">

                        {user?.role === "admin" && <Link className="dropdown-item" to="/admin/dashboard"> Dashboard </Link>}
                        <Link className="dropdown-item" to="/me/order"> Orders </Link>
                        <Link className="dropdown-item" to="/me/profile"> Profile </Link>
                        <Link className="dropdown-item text-danger" to="/" onClick={logoutHandler}> Logout </Link>
                    </div>
                </div>
                    : (!isLoading &&
                        <Link to="/login" className="btn btn-sm ms-5" id="login_btn"> Login </Link>)}




            </div>
        </nav>

    )
};

export default Header