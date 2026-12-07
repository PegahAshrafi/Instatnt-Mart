import {  createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./components/layout/MainLayout";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import DealsPage from "./pages/DealsPage";

const router = createBrowserRouter([
  {
    Component: MainLayout,
    children: [
      {
        path: "/",
        Component: HomePage,
      },
      {
        path: "/products",
        Component: ProductsPage,
      },
      {
        path: "/Deals",
        Component: DealsPage,
      },
    ],
  },
]);
const App =  () => {
  return <RouterProvider router={router} />;
};

export default App;
