import { Button } from "@/components/ui/button";
import { useState } from "react";
import { IAddProductFormProps } from "@/interfaces/components/ProductList";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency } from "@/lib/utils";

export function Form({ onAdd, product }: IAddProductFormProps) {
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  const incrementQuantity = () => {
    setQuantity(quantity + 1);
  };

  const decreaseQuantity = () => {
    if (quantity === 1) return;

    setQuantity(quantity - 1);
  };

  return (
    <div className="flex flex-col w-96 gap-4">
      <Textarea placeholder="Algum comentário? Ex: tirar a cebola..." value={notes} onChange={(e) => setNotes(e.target.value)} />
      <div className="flex gap-4 justify-end">
        <div className="flex gap-4 px-2 py-2 border border-slate-300 rounded-sm">
          <button className="text-primary" onClick={decreaseQuantity}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M17.993 11c.556 0 1.007.444 1.007 1 0 .552-.45 1-1.007 1H6.007A1.001 1.001 0 0 1 5 12c0-.552.45-1 1.007-1h11.986z"></path></svg>
          </button>
          <span className="text-2xl">{quantity}</span>
          <button className="text-primary" onClick={incrementQuantity}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M13 11h4.993c.556 0 1.007.444 1.007 1 0 .552-.45 1-1.007 1H13v4.993C13 18.55 12.556 19 12 19c-.552 0-1-.45-1-1.007V13H6.007A1.001 1.001 0 0 1 5 12c0-.552.45-1 1.007-1H11V6.007C11 5.45 11.444 5 12 5c.552 0 1 .45 1 1.007V11z"></path></svg>
          </button>
        </div>
        <Button
          type="button"
          className="flex justify-between py-6 w-60"
          onClick={() => onAdd({ produto_id: product.id, produto: product.name, qtde: quantity, valor_unit: product.valor, obs: notes })}
        >
          <span>Adicionar</span>
          <span>{formatCurrency(product.valor * quantity)}</span>
        </Button>
      </div>
    </div>
  );
}
