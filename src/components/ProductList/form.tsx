import { Button } from "@/components/ui/button";
import { useState } from "react";
import { IAddProductFormProps } from "@/interfaces/components/ProductList";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency } from "@/lib/utils";
import { QuantityControl } from "./QuantityControl";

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
    <div className="flex w-full flex-col gap-4">
      <Textarea placeholder="Algum comentário? Ex: tirar a cebola..." value={notes} onChange={(e) => setNotes(e.target.value)} />
      <div className="flex gap-4 justify-end">
        <QuantityControl
          incrementQuantity={incrementQuantity}
          decreaseQuantity={decreaseQuantity}
          quantity={quantity}
        />
        <Button
          type="button"
          className="flex justify-between py-6 w-60"
          onClick={() => onAdd({ produto_id: product.id, produto: product.name, qtde: quantity, valor_unit: product.valor, obs: notes, data: product })}
        >
          <span>Adicionar</span>
          <span>{formatCurrency(product.valor * quantity)}</span>
        </Button>
      </div>
    </div>
  );
}
