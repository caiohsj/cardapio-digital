import { PayloadAction, createSlice  } from "@reduxjs/toolkit";
import { IProduct } from "@/interfaces/data/product";
import { RootState } from "@/store";

type ProductsState = {
  products: IProduct[]
};

const initialState: ProductsState = {
  products: []
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    fetchAll: (state, action: PayloadAction<IProduct[]>) => {
      state.products = action.payload;
    }
  }
});

export const { fetchAll } = productsSlice.actions;

export const allProducts = (state: RootState) => state.products.products;

export default productsSlice.reducer;
