import { ICartProduct } from "@/interfaces/data/product";
import { store } from "@/store";
import { add } from "@/store/reducers/cart";
import { Form } from "@/components/ProductList/form";
import { useNavigate, useParams } from "react-router-dom";
import { useAppSelector } from "@/hooks/store";
import { currentProduct } from "@/store/reducers/products";
import { useEffect } from "react";
import { fetchProductById } from "@/data/products";
import { Back } from "@/components/ui/icons/Back";

export function ProductDetails() {
  const { productId } = useParams();
  const product = useAppSelector(currentProduct);
  const navigate = useNavigate();

  const addProduct = (product: ICartProduct) => {
    store.dispatch(add(product));
    navigate("/cart");
  };

  useEffect(() => {
    fetchProductById(Number(productId));
  }, [productId]);

  return (
    <div className="w-full h-full p-4">
      <div className="flex items-center justify-center p-4 relative">
        <button className="text-primary absolute top-2 left-4" onClick={() => window.history.back()}>
          <Back width={46} height={46} />
        </button>
        <h2 className="text-center text-xl w-full">
          {product.name}
        </h2>
      </div>
      <div className="grid h-full">
        <img src={product.img} alt={product.name} className="flex mx-auto w-full max-w-xs object-cover" />
        <p className="text-slate-400 text-center">{product.descricao}</p>

        <div className="w-full justify-self-end flex justify-center">
          <Form onAdd={addProduct} product={product} />
        </div>
      </div>
    </div>
  );
}
