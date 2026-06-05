

import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuth } from './baseQueryWithAuth';


export const orderApi = createApi({
  reducerPath: "orderApi",
  baseQuery: baseQueryWithAuth,
  endpoints: (builder) => ({



    createNewOrder: builder.mutation({
      query(body) {

        return {

          url: "/order/new",
          method: "POST",
          body,
        }
      },
    }),


    stripeCheckoutSession: builder.mutation({
      query(body) {

        return {

          url: "/payment/checkout_session",
          method: "POST",
          body,
        }
      },
    }),

  }),
});

export const { useCreateNewOrderMutation, useStripeCheckoutSessionMutation } = orderApi;