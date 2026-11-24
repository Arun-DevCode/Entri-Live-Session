import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "../pages/Home";
import Cart from "@pages/cart/index";
import Profile from "../pages/Profile";
// App config
const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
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
