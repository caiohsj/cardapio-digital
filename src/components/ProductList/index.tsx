import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ICartProduct, IProduct } from "@/interfaces/data/product";
import { store } from "@/store";
import { add, toggleOpenCartDetails } from "@/store/reducers/cart";
import { Form } from "./form";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function ProductList(props: { products: IProduct[] }) {
  const addProduct = (product: ICartProduct) => {
    store.dispatch(add(product));
    store.dispatch(toggleOpenCartDetails());
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {
        props.products.map(({ id, group_id, uuid, nome, descricao, valor, img }) => {
          return (
            <Card className="flex flex-col-reverse items-center p-4 sm:flex-row" key={id}>
              <div className="flex flex-col w-full">
                <CardHeader>
                  <CardTitle>{ nome }</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">
                    { descricao }
                  </CardDescription>
                </CardContent>
                <CardFooter className="gap-4">
                  <p>{formatCurrency(valor)}</p>

                  <Popover>
                    <PopoverTrigger>
                      <Button type="button">Adicionar</Button>
                    </PopoverTrigger>
                    <PopoverContent>
                      <Form onAdd={addProduct} product={{ id, group_id, uuid, nome, descricao, valor, img }} />
                    </PopoverContent>
                  </Popover>
                </CardFooter>
              </div>
              <img src={img} alt={nome} className="flex w-40 h-40 object-cover" />
            </Card>
          );
        })
      }
    </div>
  );
}
