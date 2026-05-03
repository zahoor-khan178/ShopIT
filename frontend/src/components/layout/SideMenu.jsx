
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const SideMenu = () => {

    const menuItems = [
        {
            name: "Profile",
            url: "/me/Profile",
            icon: "fas fa-user",
        },
        {
            name: "Update Profile",
            url: "/me/Update_Profile",
            icon: "fas fa-user",
        },
        {
            name: "Upload Avatar",
            url: "/me/Upload_Avatar",
            icon: "fas fa-user-circle",
        },
        {
            name: "Update Password",
            url: "/me/Update_Password",
            icon: "fas fa-lock",
        },
    ];

    const location = useLocation();
    const [activeMenuItem, setactiveMenuItem] = useState(location.pathname);
    const handleMenuItemClic=(menuItemUrl)=>{

        setactiveMenuItem(menuItemUrl);
    }


    return (
        <div className="list-group mt-5 pl-4">

            {menuItems?.map((menuItem, index) => (

                <Link
                    key={index}
                    to={menuItem.url}
                    className={`fw-bold list-group-item list-group-item-action 
                        ${activeMenuItem.includes(menuItem.url) ? "active"
                            : ""
                        }`}

                        onClick={()=>handleMenuItemClic(menuItem.url)}

                    area-current={
                        `${activeMenuItem.includes(menuItem.url) ? "true"
                            : "false"
                    }`
                    }
                >
                    <i className={`${ menuItem.icon } fa - fw pe - 2`}></i> {menuItem.name}
                </Link>

            ))

            }
        </div>

    )
};

export default SideMenu;