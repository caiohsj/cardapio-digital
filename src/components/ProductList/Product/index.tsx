import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IProductProps } from "@/interfaces/components/ProductList";
import { ICartProduct } from "@/interfaces/data/product";
import { formatCurrency } from "@/lib/utils";
import { store } from "@/store";
import { add, toggleOpenCartDetails } from "@/store/reducers/cart";
import { Form } from "../form";
import { useRef } from "react";
import { Close } from "@/components/ui/icons/Close";

export function Product({ product }: IProductProps) {
  const addProduct = (product: ICartProduct) => {
    store.dispatch(add(product));
    store.dispatch(toggleOpenCartDetails());
    dialogRef.current?.close();
  };
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openDialog = () => {
    dialogRef.current?.showModal();
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  return (
    <div>
      <Card
        className="flex flex-col-reverse items-center p-4 cursor-pointer hover:border-primary border sm:flex-row"
        onClick={openDialog}
      >
        <div className="flex flex-col w-full items-center sm:items-start">
          <CardHeader>
            <CardTitle>{ product.name }</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="mb-4">
              { product.descricao }
            </CardDescription>
          </CardContent>
          <CardFooter className="gap-4">
            <p>{formatCurrency(product.valor)}</p>
          </CardFooter>
        </div>
        <img src={product.img} alt={product.name} className="flex w-40 h-40 object-cover" />
      </Card>

      <dialog ref={dialogRef} className="p-4 rounded-md">
        <div className="flex justify-end">
          <button className="outline-none hover:text-slate-500" onClick={closeDialog}>
            <Close width={36} height={36} />
          </button>
        </div>
        <div className="flex flex-col md:flex-row md:w-[320px] lg:w-[800px] xl:w-[1000px]">
          <img src={product.img} alt={product.name} className="flex w-full object-cover" />

          <div className="flex flex-col gap-4">
            <h2 className="text-center">
              {product.name}
            </h2>
            <p className="text-slate-400">{product.descricao}</p>
            <Form onAdd={addProduct} product={product} />
          </div>
        </div>
      </dialog>
    </div>
  );
}
