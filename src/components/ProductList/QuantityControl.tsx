import { IQuantityControlProps } from "@/interfaces/components/ProductList";

export function QuantityControl({ incrementQuantity, decreaseQuantity, quantity }: IQuantityControlProps) {
  return (
    <div className="flex gap-4 px-2 py-2 border border-slate-300 rounded-sm">
      <button className="text-primary" onClick={decreaseQuantity}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M17.993 11c.556 0 1.007.444 1.007 1 0 .552-.45 1-1.007 1H6.007A1.001 1.001 0 0 1 5 12c0-.552.45-1 1.007-1h11.986z"></path></svg>
      </button>
      <span className="text-xl">{quantity}</span>
      <button className="text-primary" onClick={incrementQuantity}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M13 11h4.993c.556 0 1.007.444 1.007 1 0 .552-.45 1-1.007 1H13v4.993C13 18.55 12.556 19 12 19c-.552 0-1-.45-1-1.007V13H6.007A1.001 1.001 0 0 1 5 12c0-.552.45-1 1.007-1H11V6.007C11 5.45 11.444 5 12 5c.552 0 1 .45 1 1.007V11z"></path></svg>
      </button>
    </div>
  );
}
