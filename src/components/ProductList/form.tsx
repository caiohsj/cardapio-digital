import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ChangeEvent, useState } from "react";
import { IAddProductFormProps } from "@/interfaces/components/ProductList";
import { Textarea } from "@/components/ui/textarea";

export function Form({ onAdd, product }: IAddProductFormProps) {
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitDisabled, setSubmitDisabled] = useState(false);

  const onChangeQuantityInput = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuantity(Number(value));

    if (value.length > 2) {
      setError("A quantidade não pode ter mais que 2 caracteres");
      setSubmitDisabled(true);
      return;
    }

    if (Number(value) < 1) {
      setError("A quantidade não pode ser menor que 1");
      setSubmitDisabled(true);
      return;
    }

    setError("");
    setSubmitDisabled(false);
  };

  return (
    <div className="flex flex-col gap-2">
      <Input type="number" placeholder="Quantidade" value={quantity} onChange={(e) => onChangeQuantityInput(e)} />
      {error ? <span className="text-red-400">{error}</span> : <></>}
      <Textarea placeholder="Algum comentário? Ex: tirar a cebola..." value={notes} onChange={(e) => setNotes(e.target.value)} />
      <Button type="button" onClick={() => onAdd({ produto_id: product.id, produto: product.name, qtde: quantity, valor_unit: product.valor, obs: notes })} disabled={submitDisabled}>Pronto</Button>
    </div>
  );
}
