import "./style.css";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { NavLink } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/hooks/store";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { selectedProducts } from "@/store/reducers/cart";

type Link = {
  text: string;
  path: string;
}

export function Layout(props: { children: JSX.Element }) {
  const links: Link[] = [
    { text: "Inicio", path: "/" },
    { text: "Produtos", path: "/products" }
  ];
  const prods = useAppSelector(selectedProducts);
  const total = () => {
    return (prods.map(({ quantity, valor }) => quantity * valor).reduce((prev, current) => prev + current, 0));
  };
  const [openCartDetails, setOpenCartDetails] = useState(false);

  return (
    <div>
      <div className="flex justify-between gap-10 p-4 mb-8 border-b border-b-slate-300">
        <svg width="80" height="43" viewBox="0 0 80 43" fill="#ea1d2c" xmlns="http://www.w3.org/2000/svg"><path d="M0 24.2583H6.08948L9.49868 7.47168H3.40838L0 24.2583Z"></path><path d="M3.94678 4.83583H10.0338L11.016 0H4.92165L3.94678 4.83583Z"></path><path d="M8.49829 28.9853H14.5878L18.283 10.818H22.7267L23.4262 7.47195H18.9449L19.0985 6.6962C19.3853 5.26503 19.8503 3.6004 22.1465 3.6004C23.5071 3.6004 24.8113 3.74801 26.0762 4.27989L26.7692 0.744473C25.361 0.250433 23.8765 -0.00141515 22.381 5.98087e-06C17.4871 5.98087e-06 14.1163 2.9137 12.8824 7.47195H10.7675L10.1065 10.818H12.1902L8.49829 28.9853Z"></path><path d="M27.7899 24.6327C34.9809 24.6327 39.9705 18.0641 39.9705 12.706C39.9705 8.80399 36.2819 7.09766 32.7754 7.09766C24.8849 7.09766 20.5916 14.1613 20.5916 19.0252C20.5916 22.9272 24.3178 24.6327 27.7899 24.6327Z"></path><path d="M47.0008 24.6327C54.1918 24.6327 59.1814 18.0641 59.1814 12.706C59.1814 8.80399 55.4854 7.09766 51.9822 7.09766C44.0958 7.09766 39.7959 14.1613 39.7959 19.0252C39.7959 22.9272 43.5262 24.6327 46.9975 24.6327"></path><path d="M69.082 24.2579H75.1372L80.0001 0.374023H73.9098L72.4585 7.47133C71.6501 7.29637 70.8258 7.20203 69.9981 7.18974C64.0328 7.18974 58.6077 14.778 58.6077 20.2011C58.6077 22.4321 60.0581 24.6318 62.5202 24.6318C66.0193 24.6318 68.4414 22.919 69.4522 21.3138H69.8297L69.082 24.2579Z"></path><path d="M50.3215 36.9096C45.868 40.7017 39.9142 42.6487 33.4431 42.2468C25.2837 41.7454 19.6265 35.4279 18.489 29.0197H18.8763C20.7117 33.111 25.1799 36.8887 30.7873 37.5096C36.2623 38.1137 42.9711 35.6397 46.6525 32.1082L42.5225 28.9844L54.7865 29.0197L52.1471 42.0029L50.3215 36.9096Z"></path></svg>
        <Menubar className="flex justify-center border-none">
          {links.map(({ text, path }) => (
            <MenubarMenu key={path}>
              <NavLink
                to={path}
              >
                <MenubarTrigger
                  className="cursor-pointer hover:bg-accent hover:text-accent-foreground"
                >
                  { text }
                </MenubarTrigger>
              </NavLink>
            </MenubarMenu>
          ))}
        </Menubar>
        <div className="flex max-w-sm items-center space-x-2">
          <Input type="search" placeholder="Busque por um produto" />
          <Button type="button" className="">Buscar</Button>
        </div>

        <Sheet open={openCartDetails}>
          <SheetTrigger onClick={() => setOpenCartDetails(true)} className="teste cursor-pointer" asChild>
            <div className="text-primary flex items-center gap-2">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.14096 8.00024C6.71925 8.00024 5.49276 8.99817 5.20365 10.3902L3.99972 16.1868C3.48396 18.6701 5.37989 21.0002 7.91614 21.0002H16.0839C18.6201 21.0002 20.516 18.6701 20.0003 16.1868L18.7964 10.3902C18.5073 8.99818 17.2808 8.00024 15.8591 8.00024H8.14096Z" stroke="currentColor"></path><path d="M15 6V6C15 4.34315 13.6569 3 12 3V3C10.3431 3 9 4.34315 9 6V6" stroke="currentColor"></path></svg>
              <div className="">
                <p>R$ {total()}</p>
                <p className="text-sm">{prods.length} produtos</p>
              </div>
            </div>
          </SheetTrigger>
          <SheetContent onClose={() => setOpenCartDetails(false)} className="w-80">
            <SheetTitle className="text-2xl mb-4">Seu pedido</SheetTitle>
            <ul>
              {prods.map(({ id, nome, quantity, valor }) => (
                <li className="flex justify-between" key={id}>
                  <span>{`${quantity}x ${nome}`}</span>
                  <span>R$ {valor}</span>
                </li>
              ))}
            </ul>
            <div className="absolute flex justify-between bottom-4 left-4 right-4 text-xl">
              <span>Total</span>
              <span>R$ {total()}</span>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <main className="px-8">
        { props.children }
      </main>
    </div>
  );
}
