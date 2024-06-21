import { ProductList } from "@/components/ProductList";
import { fetchProductsByGroup } from "@/data/products";
import { useAppSelector } from "@/hooks/store";
import { allGroups } from "@/store/reducers/groups";
import { allProducts } from "@/store/reducers/products";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

export function Products() {
  const { groupId } = useParams();
  const groups = useAppSelector(allGroups);
  const products = useAppSelector(allProducts);

  useEffect(() => {
    fetchProductsByGroup(Number(groupId));
  }, [groupId]);

  return (
    <div>
      <h1 className="font-bold text-3xl mb-8">{ groups.find(({ id }) => id == Number(groupId))?.name }</h1>
      <ProductList products={products.filter(({ group_id }) => group_id == Number(groupId))} />
    </div>
  );
}
