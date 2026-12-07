import { useAtomValue } from "jotai";
import { Navigate, Outlet } from "react-router-dom";
import { authStatusAtom } from "@/atoms/auth";

const AuthLayout = () => {
  const authStatus = useAtomValue(authStatusAtom);
  if (authStatus === "authenticated") return <Navigate to="/" replace />;
  return <Outlet />;
};

export default AuthLayout;
