import { createApi } from "@reduxjs/toolkit/query/react";
import { userApi } from "./userApi";
import { baseQueryWithAuth } from "./baseQueryWithAuth";
import { setUser, setisAuthenticated } from "../features/userSlice";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: baseQueryWithAuth,

  endpoints: (builder) => ({

    // Register User
    register: builder.mutation({
      query: (body) => ({
        url: "/register",
        method: "POST",
        body,
      }),

      async onQueryStarted(args, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;

          // Load authenticated user after registration
          await dispatch(
            userApi.endpoints.getMe.initiate(undefined, {
              forceRefetch: true,
            })
          );

        } catch (error) {
          console.log(error);
        }
      },
    }),

    // Login User
    login: builder.mutation({
      query: (body) => ({
        url: "/login",
        method: "POST",
        body,
      }),

      async onQueryStarted(args, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;

          // Load authenticated user after login
          await dispatch(
            userApi.endpoints.getMe.initiate(undefined, {
              forceRefetch: true,
            })
          );

        } catch (error) {
          console.log(error);
        }
      },
    }),

    // Logout User
    logout: builder.mutation({
      query: () => ({
        url: "/logout",
        method: "POST",
      }),

      async onQueryStarted(args, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;

          dispatch(setUser(null));
          dispatch(setisAuthenticated(false));

        } catch (error) {
          console.log(error);
        }
      },
    }),

  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useLogoutMutation,
} = authApi;