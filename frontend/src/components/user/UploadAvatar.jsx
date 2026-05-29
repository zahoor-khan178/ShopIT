import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import UserLayout from "../layout/UserLayout";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useUploadAvatarMutation } from "../../redux/API/userApi";

const UploadAvatar = () => {

    const { user, isAuthenticated } = useSelector((state) => state.user);
    const [avatar, setAvatar] = useState("");
    const [avatarpreview, setavatarPreview] = useState(

        user?.avatar ? user?.avatar?.url :"/images/default_avatar.jpg" 
    );
    const navigate = useNavigate();

    const [UploadAvatar, { isLoading, error, isSuccess }] = useUploadAvatarMutation();

    useEffect(() => {

        if (error) {
            toast.error(error?.data?.message)
        }
        if (isSuccess) {
            toast.success(" Avatar uploaded successfully");
            navigate("/me/profile", { replace: true });
        }
    }, [isSuccess, error, navigate]);

    if (!isAuthenticated) return null;

    const submitHandler = async (e) => {
        e.preventDefault();

        try {
            await UploadAvatar({ avatar }).unwrap();
        } catch (err) {
            toast.error(
                err?.data?.message ||
                err?.error ||
                "Failed to update profile"
            );
        }
    };


    const onChange=(e)=>{

        if (!e.target.files || e.target.files.length === 0) {
        return; 
    }

        const reader=new FileReader();
        reader.onload=()=>{

            if(reader.readyState===2)
            {
                setavatarPreview(reader.result);
                setAvatar(reader.result);

            }

        }
        reader.readAsDataURL(e.target.files[0]);

    }

    return (
        <UserLayout>

            <div className="row wrapper">
                <div className="col-10 col-lg-8">
                    <form
                        className="shadow rounded bg-body"
                        onSubmit={submitHandler}
                    >
                        <h2 className="mb-4">Upload Avatar</h2>

                        <div className="mb-3">
                            <div className="d-flex align-items-center">
                                <div className="me-3">
                                    <figure className="avatar item-rtl">
                                        <img src={avatarpreview} className="rounded-circle" alt="" />
                                    </figure>
                                </div>
                                <div className="input-foam">
                                    <label className="form-label" htmlFor="customFile">
                                        Choose Avatar
                                    </label>
                                    <input
                                        type="file"
                                        name="avatar"
                                        className="form-control"
                                        id="customFile"
                                        accept="images/*"
                                        onChange={onChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            id="register_button"
                            type="submit"
                            className="btn w-100 py-2"
                            disabled={isLoading}
                        >
                            {isLoading ? "Uploading.." : "Upload" }
                        </button>
                    </form>
                </div>
            </div>
        </UserLayout>
    )
};


export default UploadAvatar;
