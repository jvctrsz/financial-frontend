import { refreshAccessToken } from "@/api/auth";
import { authenticUser, authStatusAtom, unauthenticUser } from "@/atoms/auth";
import PageFallback from "@/components/ui/PageFallback";
import { useAtomValue } from "jotai";
import { useEffect, useRef, type ReactNode } from "react";

interface AuthBootstrapProps {
  children: ReactNode;
}

const AuthBootstrap = ({ children }: AuthBootstrapProps) => {
  const authStatus = useAtomValue(authStatusAtom);
  const hasBootstrapped = useRef(false);

  useEffect(() => {
    if (hasBootstrapped.current) return;
    hasBootstrapped.current = true;

    const bootstrap = async () => {
      try {
        const { accessToken } = await refreshAccessToken();
        authenticUser(accessToken);
      } catch {
        unauthenticUser();
      }
    };

    bootstrap();
  }, []);

  if (authStatus === "loading") return <PageFallback />;

  return children;
};

export default AuthBootstrap;
