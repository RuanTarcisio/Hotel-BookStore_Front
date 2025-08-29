"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/contexts/AuthStore"; 
import { LoadingScreen } from "@/components/LoadingScreen";

const PUBLIC_PATHS = ["/login", "/register", "/forgot-password"];

export function ClientSideInitializer({ children }: { children: React.ReactNode }) {
  const [isMounted, setIsMounted] = useState(false);
  const [isInitialCheckDone, setIsInitialCheckDone] = useState(false);
  const pathname = usePathname();
  const { loading, checkSession } = useAuthStore();

  useEffect(() => {
    setIsMounted(true);

    const initializeAuth = async () => {
      // Não checar em rotas públicas
      if (PUBLIC_PATHS.includes(pathname)) {
        setIsInitialCheckDone(true);
        return;
      }

      try {
        await checkSession();
      } catch (error) {
        console.error("Erro na verificação inicial:", error);
      } finally {
        setIsInitialCheckDone(true);
      }
    };

    initializeAuth();
  }, [pathname]); // Removi checkSession das dependências

  // Mostra loading apenas durante a montagem inicial E verificação
  if (!isMounted || (loading && !isInitialCheckDone)) {
    return <LoadingScreen />;
  }

  return <>{children}</>;
}