import { ProductList } from "@/components/Cart/ProductList";
import { CountryPhoneNumberInput } from "@/components/CountryPhoneNumberInput";
import { Button } from "@/components/ui/button";
import { Trash } from "@/components/ui/icons/Trash";
import { Input } from "@/components/ui/input";
import { useAppDispatch, useAppSelector } from "@/hooks/store";
import { clear, selectedProducts } from "@/store/reducers/cart";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

export function Cart() {
  const dispatch = useAppDispatch();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneFormatValid, setPhoneFormatValid] = useState(false);
  const prods = useAppSelector(selectedProducts);
  const total = () => {
    return (prods.map(({ qtde, valor_unit }) => qtde * valor_unit).reduce((prev, current) => prev + current, 0));
  };
  const disabledSubmitForm = () => {
    return prods.length < 1 || !name || !phone || !phoneFormatValid;
  };

  const clearCart = () => {
    dispatch(clear());
  };

  const onChangePhoneInput = (phone: string, valid: boolean) => {
    setPhoneFormatValid(valid);
    setPhone(phone);
  };

  const handleCreateOrderForm = (event: FormEvent) => {
    event.preventDefault();
    const headers = new Headers();
    headers.append("Content-Type", "application/json");

    const response = fetch(`${import.meta.env.VITE_API_BASE_URL}/v1/michael/pedidos`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        cliente: { nome: name, celular: phone },
        pedido: { valor_desconto: 0, valor_total:  total(), obs: ""},
        pedido_itens: prods.map(({
          produto_id,
          produto,
          qtde,
          valor_unit,
          obs
        }) => ({ produto_id, produto, qtde, valor_unitario: valor_unit, valor_desconto: 0, obs }))
      })
    });

    response.then(() => {
      toast("Pedido enviado!");
    });
  };

  return (
    <div className="mb-4">
      <div className="flex justify-between">
        <h1 className="text-xl">Meu Carrinho ({prods.length})</h1>
        <Button type="button" onClick={clearCart} className="flex gap-2" disabled={prods.length < 1}>
          <Trash width={20} height={20} />
          Limpar
        </Button>
      </div>

      <hr className="my-4" />

      <ProductList products={prods} />

      <hr className="my-4" />

      <form className="flex flex-col gap-4" onSubmit={(e) => handleCreateOrderForm(e)}>
        <label htmlFor="name" className="font-bold">Nome</label>
        <Input id="name" placeholder="Digite seu nome" value={name} onChange={(e) => setName(e.target.value)} />
        <label className="font-bold">Celular</label>
        <CountryPhoneNumberInput
          placeholder="Seu número de telefone"
          value={phone}
          onChange={onChangePhoneInput}
        />

        <hr className="my-4" />

        <ul>
          <li className="flex justify-between">
            <span>Subtotal</span>
            <span>R$ {total()}</span>
          </li>

          <li className="flex justify-between">
            <span>Taxa de entrega</span>
            <span className="text-green-500 font-semibold">Grátis</span>
          </li>

          <li className="flex justify-between font-bold">
            <span>Total</span>
            <span>R$ {total()}</span>
          </li>
        </ul>

        <hr className="my-4" />

        <Button type="submit" disabled={disabledSubmitForm()}>Fazer pedido</Button>
      </form>
    </div>
  );
}
