import {  createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./components/layout/MainLayout";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import DealsPage from "./pages/DealsPage";
import SignInForm from "./pages/SignInForm";
import ProductDetailPage from "./pages/ProductDetailPage";
import SignUpForm from "./components/common/signUpForm";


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
      {
        path: "/products/:id",
        Component: ProductDetailPage,
      },
    ],
  },
  {
    path: "/login",
    Component: SignInForm,
  },
  {
    path: "/signup",
    Component: SignUpForm,
  },
]);
const App =  () => {
  return <RouterProvider router={router} />;
};

export default App;
