import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuth } from './baseQueryWithAuth';

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Product"],

  endpoints: (builder) => ({

    getProducts: builder.query({
      query: ({ page = 1, keyword = "", min, max, category, ratings }) => {
        let url = `/products?page=${page}`;

        if (keyword) url += `&keyword=${keyword}`;
        if (category) url += `&category=${category}`;
        if (ratings) url += `&ratings=${ratings}`;
        if (min) url += `&min=${min}`;
        if (max) url += `&max=${max}`;

        return url;
      },
    }),

    getProductDetails: builder.query({
      query: (id) => `/products/${id}`,
      providesTags: ["Product"]
    }),

    submitReview: builder.mutation({
      query(body) {

        return {

          url: "/reviews",
          method: "PUT",
          body,
        }
      },

      invalidatesTags: ["Product"]
    }),


    canUserReview: builder.query({
      query: (productId) => `/can_review/?productId=${productId}`,

    }),

  }),
});

export const { useGetProductsQuery,
  useGetProductDetailsQuery,
  useSubmitReviewMutation,
  useCanUserReviewQuery
} = productApi;