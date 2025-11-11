import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

interface Product {
  id: number;
  title: string;
  price: number;
  selectedproduct: Product | null;
  category: string;
  image: string;
  onclick: string;
}

export const listapi = createAsyncThunk<Product[]>(
  "products/listapi",
  async () => {
    const response = await axios.get("https://fakestoreapi.com/products");
    return response.data;
  }
);

export const viewapi = createAsyncThunk<Product, number>(
  "product/viewapi",
  async (id) => {
    const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
    return response.data as Product;
  }
);
