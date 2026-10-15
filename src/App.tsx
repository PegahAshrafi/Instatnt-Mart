
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./Pages/Home";
import MainLayout from "./Layout/MainLayout";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const client = new QueryClient({
  defaultOptions:{
    queries:{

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
  const App = () => {
  return (
    <>
      <QueryClientProvider client={client}>
        
        <RouterProvider router={router} />
      </QueryClientProvider>
    </>
  );
};

export default App;
