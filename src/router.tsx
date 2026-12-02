import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./Layout/MainLayout/MainLayout";
import Main from "./pages/Main/Main";
import AuthLayout from "./Layout/AuthLayout/AuthLayout";
import SignIn from "./pages/Auth/SignIn";
import SignUp from "./pages/Auth/SignUp";
import ProtectedRoute from "./Layout/Routes/ProtectedRoute";
import GuestRoute from "./Layout/Routes/GuestRoute";

export const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <Main />,
          },
        ],
      },
    ],
  },

  {
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: "/signin",
            element: <SignIn />,
          },
          {
            path: "/signup",
            element: <SignUp />,
          },
        ],
      },
    ],
  },
]);
