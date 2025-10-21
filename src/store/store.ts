// app/store.js
import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "@/services/authApi";
import { categoriesApi } from "@/services/categories";
import { ProductSlice } from "@/services/ProductsSlice";
import { cartApi } from "@/services/cartApi";
import authReducer from "@/app/features/auth/authSlice";

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [cartApi.reducerPath]: cartApi.reducer,
    [categoriesApi.reducerPath]: categoriesApi.reducer,
    [ProductSlice.reducerPath]: ProductSlice.reducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      authApi.middleware,
      cartApi.middleware,
      categoriesApi.middleware,
      ProductSlice.middleware,
    ]),
});
