
import { IProduct } from "@/interfaces/data/product";
import { Product } from "./Product";

export function ProductList(props: { products: IProduct[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {
        props.products.map((product) => {
          return (
            <Product product={product} key={product.id} />
          );
        })
      }
    </div>
  );
}
