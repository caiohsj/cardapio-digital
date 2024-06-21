import { ProductList } from "@/components/ProductList";
import { fetchProducts } from "@/data/products";
import { useAppSelector } from "@/hooks/store";
import { allProducts } from "@/store/reducers/products";
import { useEffect } from "react";

export function Home() {
  const products = useAppSelector(allProducts);

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <ProductList products={products} />
  );
}
