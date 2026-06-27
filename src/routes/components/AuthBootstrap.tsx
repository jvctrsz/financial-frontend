import { refreshAccessToken } from "@/api/auth";
import { accessTokenAtom, authStatusAtom } from "@/atoms/auth";
import PageFallback from "@/components/ui/PageFallback";
import { useAtom, useSetAtom } from "jotai";
import { useEffect, useRef, type ReactNode } from "react";

interface AuthBootstrapProps {
  children: ReactNode;
}

const AuthBootstrap = ({ children }: AuthBootstrapProps) => {
  const [authStatus, setAuthStatus] = useAtom(authStatusAtom);
  const setAccessToken = useSetAtom(accessTokenAtom);
  const hasBootstrapped = useRef(false);

  useEffect(() => {
    if (hasBootstrapped.current) return;
    hasBootstrapped.current = true;

    const bootstrap = async () => {
      try {
        const { accessToken } = await refreshAccessToken();
        setAccessToken(accessToken);
        setAuthStatus("authenticated");
      } catch {
        setAccessToken(null);
        setAuthStatus("unauthenticated");
      }
    };

    bootstrap();
  }, [setAccessToken, setAuthStatus]);

  if (authStatus === "loading") return <PageFallback />;

  return children;
};

export default AuthBootstrap;
