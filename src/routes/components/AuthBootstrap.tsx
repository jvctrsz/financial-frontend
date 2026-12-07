import { refreshAccessTokenOnce } from "@/api/client";
import { authStatusAtom, unauthenticUser } from "@/atoms/auth";
import PageFallback from "@/components/ui/PageFallback";
import { useAtomValue } from "jotai";
import { useEffect, type ReactNode } from "react";
import { SWRConfig } from "swr";

interface AuthBootstrapProps {
  children: ReactNode;
}

const AuthBootstrap = ({ children }: AuthBootstrapProps) => {
  const authStatus = useAtomValue(authStatusAtom);

  useEffect(() => {
    // Mesma promessa do interceptor: no StrictMode as duas montagens dividem uma chamada.
    refreshAccessTokenOnce().catch(unauthenticUser);
  }, []);

  if (authStatus === "loading") return <PageFallback />;

  // Cache novo a cada entrada/saída de sessão: o próximo usuário não vê dados do anterior.
  return (
    <SWRConfig key={authStatus} value={{ provider: () => new Map() }}>
      {children}
    </SWRConfig>
  );
};

export default AuthBootstrap;
