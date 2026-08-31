

import SideMenu from "./SideMenu";
const UserLayout=({children})=>{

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

    return(

        <div>

            <div className="mt-2 mb-4 py-4">
                <h1 className="text-center fw-bolder">User Settings</h1>
            </div>

            <div className="container">
                <div className="row justify-content-around">
                    <div className="col-12 col-lg-3">
                        <SideMenu menuItems={menuItems}/>
                    </div>
                    <div className="col-12 col-lg-8 user-dashboard">{children}</div>
                </div>
            </div>
        </div>

    )
};

export default UserLayout;