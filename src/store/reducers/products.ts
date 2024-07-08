import { PayloadAction, createSlice  } from "@reduxjs/toolkit";
import { IProduct } from "@/interfaces/data/product";
import { RootState } from "@/store";

type ProductsState = {
  products: IProduct[],
  product: IProduct,
  search: string;
};

const initialState: ProductsState = {
  products: [],
  product: {} as IProduct,
  search: ""
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    fetchAll: (state, action: PayloadAction<IProduct[]>) => {
      state.products = action.payload;
    },
    setProduct: (state, action: PayloadAction<IProduct>) => {
      state.product = action.payload;
    },
    searchProduct: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
  }
});

export const { fetchAll, searchProduct, setProduct } = productsSlice.actions;

export const allProducts = (state: RootState) => state.products.products;
export const currentProduct = (state: RootState) => state.products.product;
export const filteredProducts = (state: RootState) => (
  state.products.products.filter(prod => prod.name.toLowerCase().includes(state.products.search.toLowerCase()) || prod.descricao.toLowerCase().includes(state.products.search.toLowerCase()))
);
export default productsSlice.reducer;
