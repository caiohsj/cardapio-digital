import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ChangeEvent, useState } from "react";
import { IAddProductFormProps } from "@/interfaces/components/ProductList";
import { Textarea } from "@/components/ui/textarea";

export function Form({ onAdd, product }: IAddProductFormProps) {
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  const onChangeQuantityInput = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (value.length > 2) return;

    setQuantity(Number(value));
  };

  return (
    <div className="flex flex-col gap-2">
      <Input type="number" placeholder="Quantidade" value={quantity} onChange={(e) => onChangeQuantityInput(e)} />
      <Textarea placeholder="Algum comentário? Ex: tirar a cebola..." value={notes} onChange={(e) => setNotes(e.target.value)} />
      <Button type="button" onClick={() => onAdd({ ...product, quantity, notes })}>Pronto</Button>
    </div>
  );
}
