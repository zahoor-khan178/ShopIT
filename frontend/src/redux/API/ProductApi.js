import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuth } from './baseQueryWithAuth';

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Product", "AdminProducts"],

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

    // ADDED: Fetch trending products with pagination/filtering parameters
    getTrendingProducts: builder.query({
      query: ({ page = 1, keyword = "", min, max, category, ratings }) => {
        let url = `/trending?page=${page}`;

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

    getAdminProducts: builder.query({
      query: ({ page = 1, keyword = "" } = {}) => {
        let url = `/admin/products?page=${page}`;
        if (keyword) url += `&keyword=${keyword}`;
        return url;
      },
      providesTags: ["AdminProducts"]
    }),

    createProduct: builder.mutation({
      query(body) {
        return {
          url: "/admin/products",
          method: "POST",
          body,
        }
      },
      invalidatesTags: ["AdminProducts"]
    }),

    updateProduct: builder.mutation({
      query({ id, body }) {
        return {
          url: `/admin/products/${id}`,
          method: "PUT",
          body,
        }
      },
      invalidatesTags: ["AdminProducts", "Product"]
    }),

    uploadProductImages: builder.mutation({
      query({ id, body }) {
        return {
          url: `/admin/products/${id}/upload_images`,
          method: "PUT",
          body,
        }
      },
      invalidatesTags: ["Product"]
    }),

    deleteProductImage: builder.mutation({
      query({ id, body }) {
        return {
          url: `/admin/products/${id}/delete_image`,
          method: "PUT",
          body,
        }
      },
      invalidatesTags: ["Product"]
    }),

    deleteProduct: builder.mutation({
      query(id) {
        return {
          url: `/admin/products/${id}`,
          method: "DELETE",
        }
      },
      invalidatesTags: ["AdminProducts", "Product"]
    }),

    getProductReviews: builder.query({
      query: ({ id, page = 1, keyword = "" }) => {
        let url = `/reviews?id=${id}&page=${page}`;
        if (keyword) url += `&keyword=${encodeURIComponent(keyword)}`;
        return url;
      },
      providesTags: ["Reviews"],
    }),

    deleteProductReview: builder.mutation({
      query: ({ productId, id }) => ({
        url: `/admin/reviews?productId=${productId}&id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Reviews"],
    }),

  }),
});

export const { 
  useGetProductsQuery,
  useGetTrendingProductsQuery, // EXPORTED NEW QUERY HOOK
  useGetProductDetailsQuery,
  useSubmitReviewMutation,
  useCanUserReviewQuery,
  useGetAdminProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useUploadProductImagesMutation,
  useDeleteProductImageMutation,
  useDeleteProductMutation,
  useLazyGetProductReviewsQuery,
  useDeleteProductReviewMutation,
} = productApi;