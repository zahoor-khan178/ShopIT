import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/v1",
    credentials: 'include'
  }),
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