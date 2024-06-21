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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function ProductList(props: { products: IProduct[] }) {
  const addProduct = (product: ICartProduct) => {
    store.dispatch(add(product));
    store.dispatch(toggleOpenCartDetails());
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {
        props.products.map(({ id, group_id, uuid, name, descricao, valor, img }) => {
          return (
            <Card className="flex flex-col-reverse items-center p-4 sm:flex-row" key={id}>
              <div className="flex flex-col w-full items-center sm:items-start">
                <CardHeader>
                  <CardTitle>{ name }</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">
                    { descricao }
                  </CardDescription>
                </CardContent>
                <CardFooter className="gap-4">
                  <p>{formatCurrency(valor)}</p>

                  <Popover>
                    <PopoverTrigger className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground h-9 px-3 hover:bg-primary/90">
                      Adicionar
                    </PopoverTrigger>
                    <PopoverContent>
                      <Form onAdd={addProduct} product={{ id, group_id, uuid, name, descricao, valor, img }} />
                    </PopoverContent>
                  </Popover>
                </CardFooter>
              </div>
              <img src={img} alt={name} className="flex w-40 h-40 object-cover" />
            </Card>
          );
        })
      }
    </div>
  );
}
