import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "../pages/Home";
import Cart from "@pages/cart/index";
import Profile from "../pages/Profile";
import ProductPage from "../pages/Product";
import ReviewsPage from "../pages/reviews/Reviews";

// App config
const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/product",
    Component: ProductPage,
    errorElement: <h1>Failed to Render Component</h1>,
  },
  {
    path: "/reviews",
    Component: ReviewsPage,
  },
  {
    path: "/cart",
    Component: Cart,
  },
  {
    path: "/profile",
    Component: Profile,
  },
]);

export default function AppRouter() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}
