

import { createApi } from '@reduxjs/toolkit/query/react';
import { userApi } from './userApi';
import { baseQueryWithAuth } from './baseQueryWithAuth';


export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: baseQueryWithAuth,
  endpoints: (builder) => ({
































    
    register: builder.mutation({
      query: (body) => ({
        url: "/register",
        method: "POST",
        body,
      }),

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