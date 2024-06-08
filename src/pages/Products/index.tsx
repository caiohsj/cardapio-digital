import { ProductList } from "@/components/ProductList";
import { products } from "@/data/products";

export function Products() {
  return (
    <ProductList products={products} />
  );
}
