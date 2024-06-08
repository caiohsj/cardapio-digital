import { ProductList } from "@/components/ProductList";
import { IGroup } from "@/interfaces/group";
import { IProduct } from "@/interfaces/product";
import { useParams } from "react-router-dom";

export function Products() {
  const { groupId } = useParams()

  const groups: IGroup[] = [
    {
      id: 1,
      uuid: "group-1",
      descricao: "Pizzarias",
      alias: "Pizzas",
      img: "pizza.jpg"
    },
    {
      id: 2,
      uuid: "group-2",
      descricao: "Mercado",
      alias: "Mercado",
      img: "pizza.jpg"
    },
    {
      id: 3,
      uuid: "group-3",
      descricao: "Doces e Bolos",
      alias: "Doces",
      img: "pizza.jpg"
    },
    {
      id: 4,
      uuid: "group-4",
      descricao: "Marmitas",
      alias: "Marmitas",
      img: "pizza.jpg"
    },
  ]

  const products: IProduct[] = [
    {
      id: 1,
      group_id: 1,
      uuid: "prod-1",
      nome: "Pizza de calabresa",
      descricao: "Mussarela , requeijão , presunto tomate e orégano",
      img: "http://localhost:5174/pizza.jpg",
      valor: 45.90
    }
  ]

  return (
    <div>
      <h1 className="font-bold text-3xl mb-8">{ groups.find(({ id }) => id == Number(groupId))?.descricao }</h1>
      <ProductList products={products.filter(({ group_id }) => group_id == Number(groupId))} />
    </div>
  )
}
