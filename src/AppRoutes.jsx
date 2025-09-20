import { useRoutes } from "react-router-dom";

import App from "./App.jsx";
import Cart from "./pages/Cart.jsx";
import DetailPage from "./pages/DetailPage.jsx";

export default function AppRoutes() {
  const routes = useRoutes([
    {
      path: "/",
      element: <App />,
      children: [
        { path: "cart", element: <Cart /> },
        { path: "item/:id", element: <DetailPage /> },
      ],
    },
  ]);

  return routes;
}
