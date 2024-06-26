import { useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useAppDispatch, useAppSelector } from "@/hooks/store";
import { isOpenCartDetails, selectedProducts, toggleOpenCartDetails } from "@/store/reducers/cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { formatCurrency } from "@/lib/utils";
import PhoneInput from "react-phone-number-input/input";

export function Cart() {
  const prods = useAppSelector(selectedProducts);
  const openCartDetails = useAppSelector(isOpenCartDetails);
  const total = () => {
    return (prods.map(({ qtde, valor_unit }) => qtde * valor_unit).reduce((prev, current) => prev + current, 0));
  };
  const [currentStep, setCurrentStep] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const dispatch = useAppDispatch();
  const toggleCartDetails = () => {
    dispatch(toggleOpenCartDetails());
  };

  const handleCreateOrderForm = () => {
    const headers = new Headers();
    headers.append("Content-Type", "application/json");

    const response = fetch(`${import.meta.env.VITE_API_BASE_URL}/v1/michael/pedidos`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        cliente: { nome: name, celular: phone },
        pedido: { valor_desconto: 0 },
        pedido_itens: prods
      })
    });

    response.then(() => {
      toggleCartDetails();
      toast("Pedido enviado!");
    });
  };

  const sheetContent = () => {
    if (currentStep == 1) {
      return (
        <SheetContent onClose={() => toggleCartDetails()}>
          <button
            type="button"
            className="absolute top-4 left-4"
            onClick={() => setCurrentStep(currentStep - 1)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M5 12L11 6M5 12L11 18" stroke="#000000" />
            </svg>
          </button>
          <SheetTitle className="text-2xl my-4">Enviar seu pedido</SheetTitle>

          <form className="flex flex-col gap-4">
            <Input placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} />
            <PhoneInput
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Seu número de telefone"
              value={phone} onChange={(phoneNumber) => setPhone(String(phoneNumber?.toString()))}
            />
            <Button type="button" onClick={handleCreateOrderForm}>Enviar</Button>
          </form>
        </SheetContent>
      );
    }

    return (
      <SheetContent onClose={() => toggleCartDetails()}>
        <SheetTitle className="text-2xl my-4">Seu pedido</SheetTitle>
        <ul>
          {prods.map(({ produto_id, produto, qtde, valor_unit, obs }) => (
            <li key={produto_id}>
              <div className="flex justify-between">
                <span>
                  {`${qtde}x ${produto}`}
                </span>
                <span>{formatCurrency(valor_unit)}</span>
              </div>
              <p className="text-slate-400">{obs}</p>
            </li>
          ))}
        </ul>
        <div className="absolute flex flex-col gap-4 bottom-4 left-4 right-4 text-xl">
          <div className="flex justify-between">
            <span>Total</span>
            <span>{formatCurrency(total())}</span>
          </div>
          <Button type="button" onClick={() => setCurrentStep(currentStep + 1)}>Fazer pedido</Button>
        </div>
      </SheetContent>
    );
  };

  return (
    <Sheet open={openCartDetails}>
      <SheetTrigger onClick={() => toggleCartDetails()} className="teste cursor-pointer" asChild>
        <div className="text-primary flex items-center gap-2">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.14096 8.00024C6.71925 8.00024 5.49276 8.99817 5.20365 10.3902L3.99972 16.1868C3.48396 18.6701 5.37989 21.0002 7.91614 21.0002H16.0839C18.6201 21.0002 20.516 18.6701 20.0003 16.1868L18.7964 10.3902C18.5073 8.99818 17.2808 8.00024 15.8591 8.00024H8.14096Z" stroke="currentColor"></path><path d="M15 6V6C15 4.34315 13.6569 3 12 3V3C10.3431 3 9 4.34315 9 6V6" stroke="currentColor"></path></svg>
          <div className="">
            <p>{formatCurrency(total())}</p>
            <p className="text-sm">{prods.length} produtos</p>
          </div>
        </div>
      </SheetTrigger>

      {sheetContent()}
    </Sheet>
  );
}
