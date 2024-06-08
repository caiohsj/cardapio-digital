import { GroupList } from "@/components/GroupList"
import {
Menubar,
MenubarMenu,
MenubarTrigger,
} from "@/components/ui/menubar"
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
  ];

  return (
    <div>
      <div className="flex justify-center gap-10 py-4 mb-8 border-b border-b-black">
        <h1 className="text-2xl text-nowrap text-left font-bold font-mono">Cardápio Digital</h1>
        <Menubar className="w-full flex justify-center border-none">
          <MenubarMenu>
            <MenubarTrigger className="cursor-pointer hover:bg-accent hover:text-accent-foreground">Inicio</MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger className="cursor-pointer hover:bg-accent hover:text-accent-foreground">Produtos</MenubarTrigger>
          </MenubarMenu>
        </Menubar>
      </div>

      <GroupList groups={groups} />
    </div>
  )
}
