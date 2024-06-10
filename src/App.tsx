import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { useEffect } from "react";
import { fetchGroups } from "./data/groups";
import { fetchProducts } from "./data/products";
import { Toaster } from "sonner";

function App() {
  useEffect(() => {
    fetchGroups();
    fetchProducts();
  }, []);

  return (
    <div>
      <RouterProvider router={router} />
      <Toaster />
    </div>
  );
}

export default App;
