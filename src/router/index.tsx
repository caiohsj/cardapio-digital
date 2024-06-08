import { createBrowserRouter } from "react-router-dom";
import { Home } from "@/pages/Home";
import { Products } from "@/pages/Groups/Products";
import { Layout } from "@/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout><Home /></Layout>,
  },
  {
    path: "/groups/:groupId/products",
    element: <Layout><Products /></Layout>
  }
]);
