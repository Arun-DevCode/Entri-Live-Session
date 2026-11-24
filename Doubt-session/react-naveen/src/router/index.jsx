import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Product from "../pages/Product";
import PageNotFound from "../errors/PageNotFound";
import About from "../pages/About";

// Router config
export const AppRouter = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/product",
    Component: Product,
    errorElement: <h1>Something went to wrong in Product.</h1>,
  },
  {
    path : "/about",
  Component : About
  },
  {
    path: "*",
    Component: PageNotFound,
  },
]);
