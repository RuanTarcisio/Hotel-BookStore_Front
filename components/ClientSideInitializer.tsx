"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/contexts/AuthStore"; 
import { LoadingScreen } from "@/components/LoadingScreen";

const PUBLIC_PATHS = ["/login", "/register", "/forgot-password"]; // ajuste

export function ClientSideInitializer({ children }: { children: React.ReactNode }) {
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();
  const { loading, checkSession } = useAuthStore();

  useEffect(() => {
    setIsMounted(true);

    // não checar em rotas públicas (evita 401 repetidos)
    if (PUBLIC_PATHS.includes(pathname)) return;

    // chama checkSession mas sem recriar dependência
    checkSession().catch(console.error);
  }, [pathname, checkSession]);

  // if (!isMounted || loading) {
  //   return <LoadingScreen />;
  // }

  return <>{children}</>;
}
