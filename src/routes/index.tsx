import AuthLayout from "@/layouts/AuthLayout";
import AppLayout from "@/layouts/AppLayout";
import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import ProtectedRoutes from "./components/ProtectedRoutes";

const LoginPage = lazy(() => import("@/pages/Login/LoginPage"));
const RegisterPage = lazy(() => import("@/pages/Register/RegisterPage"));

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/registrar", element: <RegisterPage /> },
    ],
  },
  {
    element: <ProtectedRoutes />,
    children: [
      {
        element: <AppLayout />,
        children: [{ path: "/", element: <></> }],
      },
    ],
  },
]);
