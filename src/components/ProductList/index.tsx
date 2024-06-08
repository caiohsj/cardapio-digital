import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IProduct } from "@/interfaces/product";

export function ProductList(props: { products: IProduct[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {
        props.products.map(({ id, nome, descricao, valor, img }) => {
          return (
            <Card className="flex flex-row items-center p-4" key={id}>
              <div className="flex flex-col w-full">
                <CardHeader>
                  <CardTitle>{ nome }</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">
                    { descricao }
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  <p>R$ { valor }</p>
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
