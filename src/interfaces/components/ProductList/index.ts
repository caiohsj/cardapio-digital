import { IProduct, ICartProduct } from "@/interfaces/data/product";

export interface IAddProductFormProps {
  onAdd: (product: ICartProduct) => void;
  product: IProduct;
}

export interface IProductProps {
  product: IProduct;
}
