
import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./slice/productSlice"
import cartReducer from "./slice/cartSlice"
import authSlice from "../store/slice/authSlice"

const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    auth: authSlice,
  },
});

export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;