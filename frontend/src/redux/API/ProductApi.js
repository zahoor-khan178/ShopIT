import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuth } from './baseQueryWithAuth';

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: baseQueryWithAuth,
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
    }),

  }),
});

export const { useGetProductsQuery, useGetProductDetailsQuery } = productApi;