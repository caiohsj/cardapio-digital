import { ProductList } from "@/components/ProductList";
import { fetchProductsByGroup } from "@/data/products";
import { useAppSelector } from "@/hooks/store";
import { filteredProducts } from "@/store/reducers/products";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

export function Products() {
  const { groupId } = useParams();
  const products = useAppSelector(filteredProducts);

  useEffect(() => {
    fetchProductsByGroup(Number(groupId));
  }, [groupId]);

  return (
    <div>
      <ProductList products={products.filter(({ group_id }) => group_id == Number(groupId))} />
    </div>
  );
}
