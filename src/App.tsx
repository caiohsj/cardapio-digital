import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { useEffect } from "react";
import { fetchGroups } from "./data/groups";
import { Toaster } from "sonner";

function App() {
  useEffect(() => {
    fetchGroups();
  }, []);

  return (
    <div className="w-full h-full">
      <RouterProvider router={router} />
      <Toaster />
    </div>
  );
}

export default App;
