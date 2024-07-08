import { IProduct } from "@/interfaces/data/product";
import { store } from "@/store";
import { fetchAll, setProduct } from "@/store/reducers/products";

interface ProductsResponse {
  data: { Produtos: IProduct[] }
}

export const fetchProductsByGroup = async (groupId: number): Promise<void> => {
  const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/v1/michael/produtos/group/${groupId}`);
  const json: ProductsResponse = await res.json();

  store.dispatch(fetchAll(json.data.Produtos));
};

export const fetchProductById = async (id: number): Promise<void> => {
  const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/v1/michael/produtos/${id}`);
  const json: IProduct = await res.json();

  store.dispatch(setProduct(json));
};

export const fetchProducts = async (): Promise<void> => {
  const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/v1/michael/produtos`);
  const json: ProductsResponse = await res.json();

  store.dispatch(fetchAll(json.data.Produtos));
};
