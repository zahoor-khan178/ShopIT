import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { userApi } from './userApi';


export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/v1",
    credentials: "include",
  }),
  endpoints: (builder) => ({

    register: builder.mutation({
      query: (body) => ({
        url: "/register",
        method: "POST",
        body,
      }),

          async onQueryStarted(args, { dispatch, queryFulfilled }) {
            try {

              await queryFulfilled;
              await dispatch(userApi.endpoints.getMe.initiate());
             
    
            } catch (error) {
              console.log(error);
            }
          },

    }),


    login: builder.mutation({
      query: (body) => ({
        url: "/login",
        method: "POST",
        body,
      }),
      

      async onQueryStarted(args, { dispatch, queryFulfilled }) {
            try {

              await queryFulfilled;
              await dispatch(userApi.endpoints.getMe.initiate());
             
    
            } catch (error) {
              console.log(error);
            }
          },
    }),

    logout: builder.mutation({
  query: () => ({
    url: "/logout",
    method: "POST", // or POST (depends on backend)
  }),

  async onQueryStarted(args, { dispatch, queryFulfilled }) {
    try {
      await queryFulfilled;

      // clear user state
      dispatch({ type: "userSlice/setUser", payload: null });
      dispatch({ type: "userSlice/setisAuthenticated", payload: false });

    } catch (err) {
      console.log(err);
    }
  },
})

      

  }),
});

export const { useLoginMutation, useRegisterMutation, useLogoutMutation } = authApi;