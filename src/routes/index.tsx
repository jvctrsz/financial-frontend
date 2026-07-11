import AuthLayout from "@/layouts/AuthLayout";
import AppLayout from "@/layouts/AppLayout";
import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import ProtectedRoutes from "./components/ProtectedRoutes";
import { withSuspense } from "./withSuspense";

const ErrorPage = lazy(() => import("@/pages/Error/ErrorPage"));
const CardsPage = lazy(() => import("@/pages/Cards/CardsPage"));
const CategoriesPage = lazy(() => import("@/pages/Categories"));
const HomePage = lazy(() => import("@/pages/Home/HomePage"));
const FixedExpensesPage = lazy(
  () => import("@/pages/FixedExpenses/FixedExpensesPage"),
);
const InstallmentExpensesPage = lazy(
  () => import("@/pages/InstallmentExpenses/InstallmentExpensesPage"),
);
const IncomesPage = lazy(() => import("@/pages/Incomes/IncomesPage"));
const AsideExpensesPage = lazy(
  () => import("@/pages/AsideExpenses/AsideExpensesPage"),
);
const LoginPage = lazy(() => import("@/pages/Login/LoginPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFound/NotFoundPage"));
const ProfilePage = lazy(() => import("@/pages/Profile/ProfilePage"));
const RegisterPage = lazy(() => import("@/pages/Register/RegisterPage"));
const ReportsPage = lazy(() => import("@/pages/Reports/ReportsPage"));
const SalariesPage = lazy(() => import("@/pages/Salaries/SalariesPage"));
const TransactionsPage = lazy(
  () => import("@/pages/Transactions/TransactionsPage"),
);

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    errorElement: withSuspense(<ErrorPage />),
    children: [
      { path: "/login", element: withSuspense(<LoginPage />) },
      { path: "/registrar", element: withSuspense(<RegisterPage />) },
    ],
  },
  {
    element: <ProtectedRoutes />,
    errorElement: withSuspense(<ErrorPage />),
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: "/", element: withSuspense(<HomePage />) },
          { path: "/cartoes", element: withSuspense(<CardsPage />) },
          { path: "/categorias", element: withSuspense(<CategoriesPage />) },
          {
            path: "/gastos-parcelados",
            element: withSuspense(<InstallmentExpensesPage />),
          },
          {
            path: "/gastos-fixos",
            element: withSuspense(<FixedExpensesPage />),
          },
          { path: "/entradas", element: withSuspense(<IncomesPage />) },
          {
            path: "/gastos-a-parte",
            element: withSuspense(<AsideExpensesPage />),
          },
          { path: "/salarios", element: withSuspense(<SalariesPage />) },
          { path: "/relatorios", element: withSuspense(<ReportsPage />) },
          { path: "/perfil", element: withSuspense(<ProfilePage />) },
          { path: "/transacoes", element: withSuspense(<TransactionsPage />) },
          { path: "*", element: withSuspense(<NotFoundPage />) },
        ],
      },
    ],
  },
]);
