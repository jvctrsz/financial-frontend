import { refreshAccessToken } from "@/api/auth";
import { authenticUser, authStatusAtom, unauthenticUser } from "@/atoms/auth";
import PageFallback from "@/components/ui/PageFallback";
import { useAtomValue } from "jotai";
import { useEffect, type ReactNode } from "react";

interface AuthBootstrapProps {
  children: ReactNode;
}

const AuthBootstrap = ({ children }: AuthBootstrapProps) => {
  const authStatus = useAtomValue(authStatusAtom);

  useEffect(() => {
    let isMounted = true;

    const bootstrap = async () => {
      try {
        const { accessToken } = await refreshAccessToken();
        if (isMounted) authenticUser(accessToken);
      } catch {
        if (isMounted) unauthenticUser();
      }
    };

    bootstrap();

    return () => {
      isMounted = false;
    };
  }, []);

  if (authStatus === "loading") return <PageFallback />;

  return children;
};

export default AuthBootstrap;
