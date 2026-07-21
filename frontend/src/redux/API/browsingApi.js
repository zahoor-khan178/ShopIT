
import { createApi } from "@reduxjs/toolkit/query/react";

import { baseQueryWithAuth } from "./baseQueryWithAuth";

export const browsingApi = createApi({

    reducerPath: "browsingApi",

    baseQuery: baseQueryWithAuth,

    endpoints: (builder) => ({

        addBrowsingHistory: builder.mutation({

            query: (productId) => ({

                url: "/browsing",

                method: "POST",

                body: {

                    productId

                }

            })

        })

    })

});

export const {

    useAddBrowsingHistoryMutation

} = browsingApi;