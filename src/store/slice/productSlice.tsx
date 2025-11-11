import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { listapi,viewapi } from "../thunks/productthunk";

interface Product{
    id: number;
    title: string;
    price: number;
    selectedproduct : Product | null;
    category: string;
    image: string;
    onclick: string;
}
  
interface ProductState{
    items : Product[];
    loading: boolean;
    selectedproduct : Product | null;
    error: string | null;
}

const initialState : ProductState = {
    items : [],
    loading: false,
    selectedproduct : null,
    error : null,
}

const slice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(listapi.pending, (state) => {
        state.loading = true;
      })
      .addCase(listapi.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(listapi.rejected, (state) => {
        state.error = "API not fetched";
        state.loading = false;
      })
      .addCase(viewapi.pending, (state) => {
        state.loading = true;
      })
      .addCase(viewapi.fulfilled, (state, action: PayloadAction<Product>) => {
        state.selectedproduct = action.payload;
        state.loading = false;
      })
      .addCase(viewapi.rejected, (state) => {
        state.error = "View API not fetched";
        state.loading = false;
      });

  },
});

export default slice.reducer;
