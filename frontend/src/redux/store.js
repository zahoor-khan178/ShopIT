import { configureStore } from "@reduxjs/toolkit";
import { productApi } from "./API/ProductApi";
import { authApi } from "./API/AuthApi";
import { userApi } from "./API/userApi";
import userReducer from "./features/userSlice"; 
import cartReducer from "./features/cartSlice"; 

export const store = configureStore({
  reducer: {
    user: userReducer, 
    cart: cartReducer, 

    [productApi.reducerPath]: productApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      productApi.middleware,
      authApi.middleware,
      userApi.middleware
    ),
});