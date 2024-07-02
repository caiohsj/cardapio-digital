import { useAppSelector } from "@/hooks/store";
import { selectedProducts } from "@/store/reducers/cart";
import { formatCurrency } from "@/lib/utils";
import { NavLink } from "react-router-dom";

export function Cart() {
  const prods = useAppSelector(selectedProducts);
  const total = () => {
    return (prods.map(({ qtde, valor_unit }) => qtde * valor_unit).reduce((prev, current) => prev + current, 0));
  };

  return (
    <NavLink className="cursor-pointer" to="/cart">
      <div className="text-primary flex items-center gap-2">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.14096 8.00024C6.71925 8.00024 5.49276 8.99817 5.20365 10.3902L3.99972 16.1868C3.48396 18.6701 5.37989 21.0002 7.91614 21.0002H16.0839C18.6201 21.0002 20.516 18.6701 20.0003 16.1868L18.7964 10.3902C18.5073 8.99818 17.2808 8.00024 15.8591 8.00024H8.14096Z" stroke="currentColor"></path><path d="M15 6V6C15 4.34315 13.6569 3 12 3V3C10.3431 3 9 4.34315 9 6V6" stroke="currentColor"></path></svg>
        <div className="">
          <p>{formatCurrency(total())}</p>
          <p className="text-sm">{prods.length} produtos</p>
        </div>
      </div>
    </NavLink>
  );
}
