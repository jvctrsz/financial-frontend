import AuthLayout from "@/layouts/AuthLayout";
import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { withSuspense } from "./withSuspense";

const LoginPage = lazy(() => import("@/pages/Login/LoginPage"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    element: <AuthLayout />,
    children: [{ path: "/login", element: withSuspense(<LoginPage />) }],
  },
]);
