import { GroupList } from "@/components/GroupList"
import { IGroup } from "@/interfaces/group";

export function Home() {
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

  return (
    <GroupList groups={groups} />
  )
}
