import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { NavLink } from "react-router-dom"

export function Layout(props: { children: JSX.Element }) {
  return (
    <div>
      <div className="flex justify-center gap-10 py-4 mb-8 border-b border-b-black">
        <h1 className="text-4xl text-nowrap text-left font-bold font-mono">Cardápio Digital</h1>
        <Menubar className="w-full flex justify-center border-none">
          <MenubarMenu>
            <MenubarTrigger className="cursor-pointer hover:bg-accent hover:text-accent-foreground">
              <NavLink
                to={`/`}
              >
                Inicio
              </NavLink>
            </MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger className="cursor-pointer hover:bg-accent hover:text-accent-foreground">
              Produtos
            </MenubarTrigger>
          </MenubarMenu>
        </Menubar>
      </div>

      { props.children }
    </div>
  )
}
