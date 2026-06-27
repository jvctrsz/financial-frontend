import AuthLayout from "@/layouts/AuthLayout";
import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import { withSuspense } from "./withSuspense";
import ProtectedRoutes from "./components/ProtectedRoutes";

const LoginPage = lazy(() => import("@/pages/Login/LoginPage"));

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [{ path: "/login", element: withSuspense(<LoginPage />) }],
  },
  {
    element: <ProtectedRoutes />,
    children: [{ path: "/", element: <></> }],
  },
]);
