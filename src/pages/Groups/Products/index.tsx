import { ProductList } from "@/components/ProductList";
import { groups } from "@/data/groups";
import { products } from "@/data/products";
import { useParams } from "react-router-dom";

export function Products() {
  const { groupId } = useParams();

  return (
    <div>
      <h1 className="font-bold text-3xl mb-8">{ groups.find(({ id }) => id == Number(groupId))?.descricao }</h1>
      <ProductList products={products.filter(({ group_id }) => group_id == Number(groupId))} />
    </div>
  );
}
