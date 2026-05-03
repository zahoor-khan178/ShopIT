import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useUpdateProfileMutation } from "../../redux/API/userApi";
import UserLayout from "../layout/UserLayout";



const UpdateProfile = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  const [updateProfile, { isLoading, error, isSuccess }] =
    useUpdateProfileMutation();

  const user = useSelector((state) => state.user?.user);



  
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  
  useEffect(() => {

    if (error) {
        console.log("error 1:",error);
      toast.error(
        error?.data?.message ||
        error?.error ||
        "Something went wrong"
      );
    }



    if (isSuccess) {
      toast.success("Profile updated successfully");
      navigate("/me/profile", { replace: true });
    }

  }, [error, isSuccess, navigate]);

  
  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await updateProfile({ name, email }).unwrap();
    } catch (err) {

        return toast.error(err?.data?.message || "fail to update");
      
    }
  };

  return (
    <UserLayout>
      <div className="row wrapper">
        <div className="col-10 col-lg-8">
          <form
            className="shadow rounded bg-body p-4"
            onSubmit={submitHandler}
          >
            <h2 className="mb-4">Update Profile</h2>

            <div className="mb-3">
              <label htmlFor="name_field" className="form-label">
                Name
              </label>
              <input
                type="text"
                id="name_field"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email_field" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email_field"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn update-btn w-100"
              disabled={isLoading}
            >
              {isLoading ? "Updating..." : "Update"}
            </button>
          </form>
        </div>
      </div>
    </UserLayout>
  );
};

export default UpdateProfile;