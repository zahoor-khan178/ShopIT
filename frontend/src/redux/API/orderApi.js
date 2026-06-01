

import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuth } from './baseQueryWithAuth';

export const orderApi = createApi({
  reducerPath: "orderApi",
  baseQuery: baseQueryWithAuth,
  endpoints: (builder) => ({

   

    createNewOrder: builder.mutation({
      query(body){

        return{

            url:"/order/new",
            method:"POST",
            body,
        }
      },
    }),

  }),
});

export const { useCreateNewOrderMutation } = orderApi;