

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
      invalidatesTags: ["Orders"],
    }),


    MyOrders: builder.query({
      query: (id) => `/me/order`,
      providesTags: ["Orders"],
    }),


  orderDetails: builder.query({
      query: (id) => `/order/${id}`,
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


      getDashboardSales: builder.query({
      query: ({startDate, endDate}) => 
        `/admin/get_sales/?startDate=${startDate}&endDate=${endDate}`,
    }),

  }),
});

export const { useCreateNewOrderMutation, 
  useStripeCheckoutSessionMutation, 
  useMyOrdersQuery, 
  useOrderDetailsQuery,
  useLazyGetDashboardSalesQuery,

} = orderApi;