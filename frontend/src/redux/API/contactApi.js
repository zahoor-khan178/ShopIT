import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const contactApi = createApi({
    reducerPath: "contactApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "/api/v1",
        credentials: "include",
    }),

    tagTypes: ["Contact"],

    endpoints: (builder) => ({

        sendMessage: builder.mutation({
            query: (body) => ({
                url: "/contact",
                method: "POST",
                body,
            }),
        }),

        getAdminContacts: builder.query({
            query: ({ page = 1, keyword = "" }) =>
                `/admin/contacts?page=${page}&keyword=${keyword}`,
            providesTags: ["Contact"],
        }),

        deleteContact: builder.mutation({
            query: (id) => ({
                url: `/admin/contact/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Contact"],
        }),

    }),
});

export const {
    useSendMessageMutation,
    useGetAdminContactsQuery,
    useDeleteContactMutation,
} = contactApi;