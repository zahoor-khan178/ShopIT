import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuth } from "./baseQueryWithAuth";

export const contactApi = createApi({
    reducerPath: "contactApi",

    baseQuery: baseQueryWithAuth,

    tagTypes: ["Contact"],

    endpoints: (builder) => ({

        // ==========================
        // Customer
        // ==========================
        sendMessage: builder.mutation({
            query: (body) => ({
                url: "/contact",
                method: "POST",
                body,
            }),
        }),

        // ==========================
        // Admin - Get All Contacts
        // ==========================
        getAdminContacts: builder.query({
            query: ({ page = 1, keyword = "" } = {}) => {
                let url = `/admin/contacts?page=${page}`;

                if (keyword) {
                    url += `&keyword=${encodeURIComponent(keyword)}`;
                }

                return url;
            },
            providesTags: ["Contact"],
        }),

        // ==========================
        // Admin - Get Single Contact
        // ==========================
        getSingleContact: builder.query({
            query: (id) => `/admin/contact/${id}`,
            providesTags: (result, error, id) => [
                { type: "Contact", id },
            ],
        }),

        // ==========================
        // Admin - Mark As Read
        // ==========================
        markAsRead: builder.mutation({
            query: (id) => ({
                url: `/admin/contact/${id}`,
                method: "PUT",
            }),
            invalidatesTags: ["Contact"],
        }),

        // ==========================
        // Admin - Delete Contact
        // ==========================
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
    useGetSingleContactQuery,
    useMarkAsReadMutation,
    useDeleteContactMutation,
} = contactApi;