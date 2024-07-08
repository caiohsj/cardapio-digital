import { createBrowserRouter } from "react-router-dom";
import { Home } from "@/pages/Home";
import { Products as GroupProducts } from "@/pages/Groups/Products";
import { Layout } from "@/Layout";
import { Cart } from "@/pages/Cart";
import { ProductDetails } from "@/pages/Product/Details";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout><Home /></Layout>,
  },
  {
    path: "/cart",
    element: <Layout><Cart /></Layout>,
  },
  {
    path: "/groups/:groupId/products",
    element: <Layout><GroupProducts /></Layout>
  },
  {
    path: "/products/:productId",
    element: <ProductDetails />
  }
]);
