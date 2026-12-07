import { logout } from "@/api/auth";
import { unauthenticUser } from "@/atoms/auth";
import treatGenericError from "./treatGenericError";

// O AuthBootstrap limpa o cache e o ProtectedRoutes leva para /login.
export const clearSession = async () => {
  try {
    await logout();
  } catch (error) {
    treatGenericError(error);
  } finally {
    unauthenticUser();
  }
};
