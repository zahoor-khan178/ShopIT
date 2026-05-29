import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import UserLayout from "../layout/UserLayout";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useUpdateProfileMutation } from "../../redux/API/userApi";

const UpdateProfile = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  const { user, isAuthenticated } = useSelector((state) => state.user);

  const [updateProfile, { isLoading, isSuccess }] =
    useUpdateProfileMutation();

  
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  
  useEffect(() => {

    
    if (isSuccess) {
      toast.success("Profile updated successfully");
      navigate("/me/profile", { replace: true });
    }
  }, [isSuccess, navigate]);

  
  if (!isAuthenticated) return null;

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await updateProfile({ name, email }).unwrap();
    } catch (err) {
      toast.error(
        err?.data?.message ||
        err?.error ||
        "Failed to update profile"
      );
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