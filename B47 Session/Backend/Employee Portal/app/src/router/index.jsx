import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";

// Router config
const AppRouter = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/products",
  },
]);
