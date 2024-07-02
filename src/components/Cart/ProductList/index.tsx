
import { ICartProduct } from "@/interfaces/data/product";
import { Product } from "./Product";

export function ProductList(props: { products: ICartProduct[] }) {
  return (
    <div className="flex gap-4 overflow-x-auto">
      {
        (props.products.length > 0) ? props.products.map((product) => {
          return (
            <Product product={product} key={product.produto_id} />
          );
        }) : <p className="text-slate-400">Carrinho vazio</p>
      }
    </div>
  );
}
