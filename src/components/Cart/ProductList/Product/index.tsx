import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { IProductProps } from "@/interfaces/components/Cart/ProductList";
import { QuantityControl } from "@/components/ProductList/QuantityControl";
import { useAppDispatch } from "@/hooks/store";
import { decreaseProductQuantity, incrementProductQuantity, removeProduct } from "@/store/reducers/cart";
import { ICartProduct } from "@/interfaces/data/product";

export function Product({ product }: IProductProps) {
  const dispatch = useAppDispatch();
  const incrementQuantity = (product: ICartProduct) => {
    dispatch(incrementProductQuantity(product));
  };

  const decreaseQuantity = (product: ICartProduct) => {
    dispatch(decreaseProductQuantity(product));
  };

  const remove = (product: ICartProduct) => {
    dispatch(removeProduct(product));
  };

  return (
    <div>
      <Card
        className="w-80 flex flex-col-reverse items-center p-4 cursor-pointer hover:border-primary border sm:flex-row"
      >
        <div className="flex flex-col w-full items-center sm:items-start">
          <div className="w-full flex justify-between">
            <img src={product.data.img} alt={product.produto} className="flex w-40 h-40 object-cover" />
            <div>
              <CardHeader>
                <CardTitle>{ product.produto }</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  { product.obs }
                </CardDescription>
              </CardContent>
            </div>
          </div>
          <CardFooter className="gap-4">
            <div>
              <p className="text-green-500 font-bold">{formatCurrency(product.qtde * product.valor_unit)}</p>
              <button className="text-primary" onClick={() => remove(product)}>
                Remover
              </button>
            </div>
            <QuantityControl
              incrementQuantity={() => incrementQuantity(product)}
              decreaseQuantity={() => decreaseQuantity(product)}
              quantity={product.qtde}
            />
          </CardFooter>
        </div>
      </Card>
    </div>
  );
}
