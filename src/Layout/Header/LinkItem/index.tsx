import { LinkItemProps } from "@/interfaces/layout";
import { NavLink, useLocation } from "react-router-dom";

export function LinkItem({ link }: LinkItemProps) {
  const location = useLocation();

  return (
    <li
      className="p-4 border-b-4 w-full h-full text-center"
      style={{
        borderColor: (link.path === location.pathname) ? "#ea1d2c" : "",
        color: (link.path === location.pathname) ? "#ea1d2c" : ""
      }}
    >
      <NavLink to={link.path} className="text-nowrap font-bold">{link.text}</NavLink>
    </li>
  );
}
