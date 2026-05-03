import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { setUser, setisAuthenticated } from "../features/userSlice";
import toast from "react-hot-toast";

const baseQuery = fetchBaseQuery({
    baseUrl: "/api/v1",
    credentials: "include",
});

//  GLOBAL FLAG to prevent multiple toasts
let isShowingError = false;

export const baseQueryWithAuth = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);

  if (result.error) {
    const status = result.error.status;

    if (status === 401) {
      const message =
        result.error?.data?.message ||
        "Session expired. Please login again.";

      //  public routes (no redirect here)
      const publicRoutes = ["/login", "/register"];
      const currentPath = window.location.pathname;

      const isPublicRoute = publicRoutes.includes(currentPath);

      // clear redux state
      api.dispatch(setUser(null));
      api.dispatch(setisAuthenticated(false));

      //  PREVENT MULTIPLE TOASTS + BLOCK ON PUBLIC PAGES
      if (!isPublicRoute && !isShowingError) {
        isShowingError = true;

        toast.error(message);

        setTimeout(() => {
          isShowingError = false;
          window.location.href = "/login";
        }, 1500);
      }
    }
  }

    return result;
};