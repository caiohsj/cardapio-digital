import { useAppDispatch, useAppSelector } from "@/hooks/store";
import { Link } from "@/interfaces/layout";
import { allGroups } from "@/store/reducers/groups";
import { LinkItem } from "./LinkItem";
import { useParams } from "react-router-dom";
import { Back } from "@/components/ui/icons/Back";
import { Search } from "lucide-react";
import "./style.css";
import { useRef } from "react";
import { searchProduct } from "@/store/reducers/products";

export function Header() {
  const dispatch = useAppDispatch();
  const { groupId } = useParams();
  const groups = useAppSelector(allGroups);
  const currentGroup = groups.find(group => group.id === Number(groupId));
  const links: Link[] = [
    { text: "Inicio", path: "/", index: null },
    ...groups.map(({ name, id }, index) => ({ text: name, path: `/groups/${id}/products`, index }))
  ];
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const onClickSearch = () => {
    console.log("onClickSearch");
    searchContainerRef.current?.classList.toggle("expanded");
  };

  return (
    <header className="header">
      <div className="flex items-center justify-between gap-10 p-4 border-b border-b-slate-300">
        <button className="text-primary w-full" onClick={() => window.history.back()}>
          <Back width={46} height={46} />
        </button>

        {(currentGroup) ? (
          <h1 className="w-full h-10 text-xl font-bold flex items-center">{currentGroup.name}</h1>
        ) : (
          <div className="flex items-center justify-start w-full">
            <svg className="text-primary w-20 h-10" viewBox="0 0 80 43" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 24.2583H6.08948L9.49868 7.47168H3.40838L0 24.2583Z"></path><path d="M3.94678 4.83583H10.0338L11.016 0H4.92165L3.94678 4.83583Z"></path>
              <path d="M8.49829 28.9853H14.5878L18.283 10.818H22.7267L23.4262 7.47195H18.9449L19.0985 6.6962C19.3853 5.26503 19.8503 3.6004 22.1465 3.6004C23.5071 3.6004 24.8113 3.74801 26.0762 4.27989L26.7692 0.744473C25.361 0.250433 23.8765 -0.00141515 22.381 5.98087e-06C17.4871 5.98087e-06 14.1163 2.9137 12.8824 7.47195H10.7675L10.1065 10.818H12.1902L8.49829 28.9853Z"></path>
              <path d="M27.7899 24.6327C34.9809 24.6327 39.9705 18.0641 39.9705 12.706C39.9705 8.80399 36.2819 7.09766 32.7754 7.09766C24.8849 7.09766 20.5916 14.1613 20.5916 19.0252C20.5916 22.9272 24.3178 24.6327 27.7899 24.6327Z"></path>
              <path d="M47.0008 24.6327C54.1918 24.6327 59.1814 18.0641 59.1814 12.706C59.1814 8.80399 55.4854 7.09766 51.9822 7.09766C44.0958 7.09766 39.7959 14.1613 39.7959 19.0252C39.7959 22.9272 43.5262 24.6327 46.9975 24.6327"></path>
              <path d="M69.082 24.2579H75.1372L80.0001 0.374023H73.9098L72.4585 7.47133C71.6501 7.29637 70.8258 7.20203 69.9981 7.18974C64.0328 7.18974 58.6077 14.778 58.6077 20.2011C58.6077 22.4321 60.0581 24.6318 62.5202 24.6318C66.0193 24.6318 68.4414 22.919 69.4522 21.3138H69.8297L69.082 24.2579Z"></path>
              <path d="M50.3215 36.9096C45.868 40.7017 39.9142 42.6487 33.4431 42.2468C25.2837 41.7454 19.6265 35.4279 18.489 29.0197H18.8763C20.7117 33.111 25.1799 36.8887 30.7873 37.5096C36.2623 38.1137 42.9711 35.6397 46.6525 32.1082L42.5225 28.9844L54.7865 29.0197L52.1471 42.0029L50.3215 36.9096Z"></path>
            </svg>
          </div>
        )}

        <div ref={searchContainerRef} className="text-primary search" >
          <button onClick={onClickSearch}>
            <Search width={24} height={24} />
          </button>
          <input type="search" onChange={(e) => dispatch(searchProduct(e.target.value))} name="" id="" />
        </div>
      </div>

        <ul className="flex items-center justify-between overflow-x-auto mb-8 border-b border-b-slate-300 text-slate-400">
          {links.map(link => (
            <LinkItem link={link} key={link.index} />
          ))}
        </ul>
    </header>
  );
}
