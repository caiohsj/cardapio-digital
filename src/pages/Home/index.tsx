import { ProductList } from "@/components/ProductList";
import { fetchProducts } from "@/data/products";
import { useAppSelector } from "@/hooks/store";
import { filteredProducts } from "@/store/reducers/products";
import { useEffect } from "react";

export function Home() {
  const products = useAppSelector(filteredProducts);

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <ProductList products={products} />
  );
}
