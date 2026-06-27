import { authStatusAtom } from "@/atoms/auth";
import { useAtomValue } from "jotai";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoutes = () => {
  const authStatus = useAtomValue(authStatusAtom);
  if (authStatus === "unauthenticated") return <Navigate to="/login" replace />;
  return <Outlet />;
};

export default ProtectedRoutes;
