import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./Pages/Home";
import MainLayout from "./Layout/MainLayout";
import { QueryClient } from "@tanstack/react-query";

const App = () => {
  const clinet=new QueryClient({
    defaultOptions:{
         queries:{
      retry:
    }
    }
 
  });
  const router = createBrowserRouter([
    {
      Component: MainLayout,
      children: [
        {
          path: "/",
          Component: Home,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default App;
