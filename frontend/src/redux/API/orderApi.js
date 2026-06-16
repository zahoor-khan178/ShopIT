import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuth } from './baseQueryWithAuth';

export const orderApi = createApi({
  reducerPath: "orderApi",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Orders", "Order"], // Declared tag types for caching invalidation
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
  // Transform raw inputs cleanly into safe URL queries
  query: ({ page = 1, keyword = "", sort = "" } = {}) => {
    let url = `/me/order?page=${page}`;
    if (keyword) url += `&keyword=${encodeURIComponent(keyword)}`;
    if (sort) url += `&sort=${sort}`;
    return url;
  },
  providesTags: ["Orders"],
}),

    orderDetails: builder.query({
      query: (id) => `/order/${id}`,
      providesTags: (result, error, id) => [{ type: "Order", id }],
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
      query: ({ startDate, endDate }) =>
        `/admin/get_sales/?startDate=${startDate}&endDate=${endDate}`,
    }),

getAdminOrders: builder.query({
  query: ({ page = 1, keyword = "" } = {}) => {
    let url = `/admin/order?page=${page}`;
    if (keyword) url += `&keyword=${keyword}`;
    return url;
  },
  providesTags: ["Orders"],
}),
    deleteOrder: builder.mutation({
      query: (id) => ({
        url: `/admin/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Orders"],
    }),

    updateOrder: builder.mutation({
      query: ({ id, body }) => ({
        url: `/admin/update/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Order", id }, "Orders"],
    }),
  }),
});

export const { 
  useCreateNewOrderMutation,
  useStripeCheckoutSessionMutation,
  useMyOrdersQuery,
  useOrderDetailsQuery, // Hook aligned here
  useLazyGetDashboardSalesQuery,
  useGetAdminOrdersQuery,
  useDeleteOrderMutation,
  useUpdateOrderMutation,
} = orderApi;