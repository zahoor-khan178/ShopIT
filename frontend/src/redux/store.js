
 import {configureStore} from "@reduxjs/toolkit";
import { productApi } from "./API/ProductApi";
export const store=configureStore({

    reducer:{

        [productApi.reducerPath]:productApi.reducer,
    },

    middleware:(getDefaultMiddleware)=>getDefaultMiddleware().concat([productApi.middleware]),
});