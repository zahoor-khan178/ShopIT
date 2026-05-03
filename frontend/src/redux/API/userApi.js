
import { createApi } from '@reduxjs/toolkit/query/react';
import { setisAuthenticated, setUser } from '../features/userSlice';
import { baseQueryWithAuth } from "./baseQueryWithAuth";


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
  }),




});


export const { useGetMeQuery, useUpdateProfileMutation } = userApi;