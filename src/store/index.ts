import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/store/reducers/cart";
import productReducer from "@/store/reducers/products";
import groupReducer from "@/store/reducers/groups";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productReducer,
    groups: groupReducer
  }
});

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch
