import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./Layout/MainLayout/MainLayout";
import Main from "./pages/Main/Main";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Main />,
      },
    ],
  },
]);
