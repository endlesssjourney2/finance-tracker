import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./Layout/MainLayout/MainLayout";
import AuthLayout from "./Layout/AuthLayout/AuthLayout";
import SignIn from "./pages/Auth/SignIn";
import SignUp from "./pages/Auth/SignUp";
import ProtectedRoute from "./Layout/Routes/ProtectedRoute";
import GuestRoute from "./Layout/Routes/GuestRoute";
import Dashboard from "./pages/Dashboard/Dashboard";
import Analytics from "./pages/Analytics/Analytics";
import SavingsGoals from "./pages/SavingsGoals/SavingsGoals";
import Profile from "./pages/Profile/Profile";
import ForgotPassword from "./pages/Auth/ForgotPassword/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword/ResetPassword";
import TransactionPage from "./pages/Transactions/TransactionPage";

export const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: "/income",
            element: <TransactionPage type="income" key="income" />,
          },
          {
            path: "/expense",
            element: <TransactionPage type="expense" key="expense" />,
          },
          {
            path: "/analytics",
            element: <Analytics />,
          },
          {
            path: "/goals",
            element: <SavingsGoals />,
          },
          {
            path: "/profile",
            element: <Profile />,
          },
        ],
      },
    ],
  },

  {
    element: <AuthLayout />,
    children: [
      {
        element: <GuestRoute />,
        children: [
          {
            path: "/signin",
            element: <SignIn />,
          },
          {
            path: "/signup",
            element: <SignUp />,
          },
          {
            path: "/forgot-password",
            element: <ForgotPassword />,
          },
        ],
      },
      {
        path: "/reset-password",
        element: <ResetPassword />,
      },
    ],
  },
]);
