import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { setUser, setisAuthenticated } from "../features/userSlice";

// Read the Vercel environment variable, fallback to relative path for local development if needed
const baseQuery = fetchBaseQuery({
  baseUrl: process.env.REACT_APP_BACKEND_API_URL || "/api/v1",
  credentials: "include", // Essential for sending secure cookies across Vercel domains
});

export const baseQueryWithAuth = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);

  if (result.error) {
    const status = result.error.status;

    if (status === 401) {
      // public routes (no redirect here)
      const publicRoutes = ["/login", "/register", "/password/forgot"];
      const currentPath = window.location.pathname;

      const isPublicRoute = publicRoutes.includes(currentPath) ||
                            currentPath.startsWith("/password/reset/");

      // clear redux state
      api.dispatch(setUser(null));
      api.dispatch(setisAuthenticated(false));

      // Immediate redirect (no toast, no delay)
      if (!isPublicRoute) {
        window.location.href = "/login";
      }
    }
  }

  return result;
};