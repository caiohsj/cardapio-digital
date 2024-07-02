import { ICartProduct } from "@/interfaces/data/product";
import { createSlice, PayloadAction  } from "@reduxjs/toolkit";
import { RootState } from "@/store";

type CartState = {
  products: ICartProduct[],
  openCartDetails: boolean
};

const initialState: CartState = {
  products: [],
  openCartDetails: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    add: (state, action: PayloadAction<ICartProduct>) => {
      const newProduct = action.payload;
      const productId = state.products.findIndex(({ produto_id }) => produto_id === newProduct.produto_id);

      if (productId === -1) state.products.push(newProduct);
      else state.products[productId].qtde = state.products[productId].qtde + newProduct.qtde;
    },
    incrementProductQuantity: (state, action: PayloadAction<ICartProduct>) => {
      const cartProduct = action.payload;
      const productId = state.products.findIndex(({ produto_id }) => produto_id === cartProduct.produto_id);

      if (productId != -1) state.products[productId].qtde = state.products[productId].qtde + 1;
    },
    decreaseProductQuantity: (state, action: PayloadAction<ICartProduct>) => {
      const cartProduct = action.payload;
      const productId = state.products.findIndex(({ produto_id }) => produto_id === cartProduct.produto_id);

      if (productId != -1) state.products[productId].qtde = state.products[productId].qtde - 1;
    },
    removeProduct: (state, action: PayloadAction<ICartProduct>) => {
      const cartProduct = action.payload;
      state.products = state.products.filter(product => product.produto_id != cartProduct.produto_id);
    },
    clear: (state) => {
      state.products = [];
    },
    toggleOpenCartDetails: (state) => {
      state.openCartDetails = !state.openCartDetails;
    }
  }
});

export const {
  add,
  toggleOpenCartDetails,
  incrementProductQuantity,
  decreaseProductQuantity,
  removeProduct,
  clear
} = cartSlice.actions;

export const selectedProducts = (state: RootState) => state.cart.products;
export const isOpenCartDetails = (state: RootState) => state.cart.openCartDetails;

export default cartSlice.reducer;
