



const Header = () => {

    return (

        <nav className="navbar row">
            <div className="col-12 col-md-3 ps-5">
                <div className="navbar-brand">
                    <a href="/">
                        <img src="/images/shopit_logo.png" alt="ShopIT Logo" />
                    </a>
                </div>
            </div>
            <div className="col-12 col-md-6 mt-2 mt-md-0">
                <form action="your_search_action_url_here" method="get">
                    <div className="input-group">
                        <input
                            type="text"
                            id="search_field"
                            aria-describedby="search_btn"
                            className="form-control"
                            placeholder="Enter Product Name ..."
                            name="keyword"
                            value=""
                        />
                        <button id="search_btn" className="btn" type="submit">
                            <i className="fa fa-search" aria-hidden="true"></i>
                        </button>
                    </div>
                </form>
            </div>
           
            <div className="  col-12 col-md-3 mt-2 mt-md-0 d-flex align-items-center justify-content-start">

                <a href="/cart" className="ms-2 d-inline-flex align-items-center" style={{ textDecoration: "none" }}>
                    <span id="cart" className="ms-3"> Cart </span>
                    <span className="ms-2" id="cart_count">0</span>
                </a>

                <div className="ms-2 dropdown">
                    <button
                        className="btn dropdown-toggle text-white d-flex align-items-center"
                        type="button"
                        id="dropDownMenuButton"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                        <figure className="avatar avatar-nav mb-0"> {/* added mb-0 to keep alignment clean */}
                            <img
                                src="../images/default_avatar.jpg"
                                alt="User Avatar"
                                className="rounded-circle"
                            />
                        </figure>
                        <span className="ms-1">User</span>
                    </button>
                    <div className="dropdown-menu" aria-labelledby="dropDownMenuButton">
                        <a className="dropdown-item" href="/admin/dashboard"> Dashboard </a>
                        <a className="dropdown-item" href="/me/orders"> Orders </a>
                        <a className="dropdown-item" href="/me/profile"> Profile </a>
                        <a className="dropdown-item text-danger" href="/"> Logout </a>
                    </div>
                </div>

                {/* Updated: Added btn-sm to make it smaller */}
                <a href="/login" className="btn btn-sm ms-1" id="login_btn"> Login </a>
            </div>
        </nav>

    )
};

export default Header