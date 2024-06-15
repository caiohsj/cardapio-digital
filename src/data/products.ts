import { IProduct } from "@/interfaces/data/product";
import { store } from "@/store";
import { fetchAll } from "@/store/reducers/products";

interface ProductsResponse {
  data: { produtos: IProduct[] }
}

export const fetchProducts = async (): Promise<void> => {
  const res = await fetch(import.meta.env.VITE_PRODUCTS_ENDPOINT);
  const json: ProductsResponse = await res.json();

  store.dispatch(fetchAll(json.data.produtos));
};
