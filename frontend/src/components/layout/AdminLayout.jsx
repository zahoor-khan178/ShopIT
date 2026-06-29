



import SideMenu from "./SideMenu";
const AdminLayout = ({ children }) => {

    const menuItems = [
        {
            name: "Dashboard",
            url: "/admin/dashboard",
            icon: "fas fa-tachometer-alt",
        },
        {
            name: "Add Product",
            url: "/admin/product/new",
            icon: "fas fa-plus",
        },
        {
            name: "Products",
            url: "/admin/products",
            icon: "fab fa-product-hunt",
        },
        {
            name: "Orders",
            url: "/admin/orders",
            icon: "fas fa-receipt",
        },

        {
            name: "Users",
            url: "/admin/users",
            icon: "fas fa-user",
        },

        {
            name: "Reviews",
            url: "/admin/reviews",
            icon: "fas fa-star",
        },

        {
            name: "Messages",
            url: "/admin/messages",
            icon: "fas fa-envelope",
        },
    ];

    return (

        <div>

            <div className="mt-2,mb-4,py-4">
                <h3 className="text-center fw-bolder">Admin Dashboard</h3>
            </div>


            <div className="row justify-content-around">
                <div className="col-12 col-lg-3">
                    <SideMenu menuItems={menuItems} />
                </div>
                <div className="col-12 col-lg-8 user-dashboard">{children}</div>
            </div>

        </div>

    )
};

export default AdminLayout;