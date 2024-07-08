import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IProductProps } from "@/interfaces/components/ProductList";
import { formatCurrency } from "@/lib/utils";
import { NavLink } from "react-router-dom";

export function Product({ product }: IProductProps) {
  return (
    <NavLink to={`/products/${product.id}`}>
      <Card
        className="flex flex-col-reverse items-center p-4 cursor-pointer hover:border-primary border sm:flex-row"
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
    </NavLink>
  );
}
