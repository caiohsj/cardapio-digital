import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { IAddProductFormProps } from "@/interfaces/components/ProductList";

export function Form({ onAdd, product }: IAddProductFormProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="flex max-w-sm items-center space-x-2">
      <Input type="number" placeholder="Quantidade" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
      <Button type="button" onClick={() => onAdd({ ...product, quantity })}>Adicionar</Button>
    </div>
  );
}
