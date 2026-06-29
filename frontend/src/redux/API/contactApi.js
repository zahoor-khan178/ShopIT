
import {createApi,fetchBaseQuery} from "@reduxjs/toolkit/query/react";

export const contactApi=createApi({

    reducerPath:"contactApi",

    baseQuery:fetchBaseQuery({

        baseUrl:"/api/v1"

    }),

    endpoints:(builder)=>({

        sendMessage:builder.mutation({

            query:(body)=>({

                url:"/contact",

                method:"POST",

                body

            })

        })

    })

});

export const {

useSendMessageMutation

}=contactApi;