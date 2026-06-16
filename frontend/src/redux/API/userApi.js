
import { createApi } from '@reduxjs/toolkit/query/react';
import { setisAuthenticated, setUser } from '../features/userSlice';
import { baseQueryWithAuth } from "./baseQueryWithAuth";
// import { uploadAvatar } from '../../../../backend/controllers/authcontroller';


export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["User"],

  endpoints: (builder) => ({

    getMe: builder.query({
      query: () => ({
        url: "/me",
      }),


      transformResponse: (result) => result.user,

      async onQueryStarted(args, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

          dispatch(setUser(data));
          dispatch(setisAuthenticated(true));

        } catch (error) {
          console.log(error);
        }
      },
      providesTags: ["User"]
    }),

    updateProfile: builder.mutation({

      query(body) {

        return {
          url: "/me/update/profile",
          method: "PUT",
          body,
        }
      },
      invalidatesTags: ["User"]
    }),


    uploadAvatar: builder.mutation({

      query(body) {

        return {
          url: "/me/upload_avatar",
          method: "PUT",
          body,
        }
      },
      invalidatesTags: ["User"]
    }),


    updatePassword: builder.mutation({

      query(body) {

        return {
          url: "/password/update",
          method: "PUT",
          body,
        }
      },
      invalidatesTags: ["User"]
    }),


    forgotPassword: builder.mutation({

      query(body) {

        return {
          url: "/password/forgot",
          method: "POST",
          body,
        }
      },
      invalidatesTags: ["User"]
    }),


    resetPassword: builder.mutation({

      query({ token, body }) {

        return {
          url: `/password/reset/${token}`,
          method: "PUT",
          body,
        }
      },
      invalidatesTags: ["User"]
    }),


getAdminUsers: builder.query({
  query: ({ page = 1, keyword = "" } = {}) => {
    let url = `/admin/users?page=${page}`;
    if (keyword) url += `&keyword=${keyword}`;
    return url;
  },
  providesTags: ["User"],
}),


    getUserDetails: builder.query({
      query: (id) => `/admin/users/${id}`,
      providesTags: ["User"],
    }),

    updateUser: builder.mutation({
      query: ({ id, body }) => ({
        url: `/admin/users/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["User"],
    }),


    // Delete a user
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/admin/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),


  }),




});


export const {
  useGetMeQuery,
  useUpdateProfileMutation,
  useUploadAvatarMutation,
  useUpdatePasswordMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useGetAdminUsersQuery,
  useGetUserDetailsQuery,
  useUpdateUserMutation,
  useDeleteUserMutation,

} = userApi;