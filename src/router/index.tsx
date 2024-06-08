import { createBrowserRouter } from "react-router-dom";
import { Home } from "@/pages/Home";
import { Products as GroupProducts } from "@/pages/Groups/Products";
import { Products } from "@/pages/Products";
import { Layout } from "@/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout><Home /></Layout>,
  },
  {
    path: "/groups/:groupId/products",
    element: <Layout><GroupProducts /></Layout>
  },
  {
    path: "/products",
    element: <Layout><Products /></Layout>
  }
]);
