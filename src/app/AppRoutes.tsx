import { createBrowserRouter } from "react-router";
import ProductViews from "../pages/ProductViews";
import MainLayout from "../layouts/MainLayout";

const Approutes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "",
        element: <ProductViews />,
      },
    ],
  },
]);

export default Approutes;
