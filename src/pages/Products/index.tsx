import { ProductList } from "@/components/ProductList";
import { useAppSelector } from "@/hooks/store";
import { allProducts } from "@/store/reducers/products";

export function Products() {
  const products = useAppSelector(allProducts);

  return (
    <ProductList products={products} />
  );
}
