import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "@/services/authApi";
import { cartApi } from "@/services/cartApi";
import { categoriesApi } from "@/services/categories";
import { ProductSlice } from "@/services/ProductsSlice";
import authReducer from "@/features/auth/authSlice";
import cartReducer from "@/features/cart/cartSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    [authApi.reducerPath]: authApi.reducer,
    [cartApi.reducerPath]: cartApi.reducer,
    [categoriesApi.reducerPath]: categoriesApi.reducer,
    [ProductSlice.reducerPath]: ProductSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      authApi.middleware,
      cartApi.middleware,
      categoriesApi.middleware,
      ProductSlice.middleware,
    ]),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
