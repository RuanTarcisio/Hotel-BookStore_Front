"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/contexts/AuthStore";
import { LoadingScreen } from "@/components/LoadingScreen";

interface Props {
  children: React.ReactNode;
  allowedRoles?: string[];
  requireAuth?: boolean; // default true
}

export default function RouteGuard({
  children,
  allowedRoles = [],
  requireAuth = true,
}: Props) {
  const router = useRouter();
  const { isAuthenticated, loading, user, lastChecked, checkSession } = useAuthStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function verify() {
      if (!requireAuth) {
        if (mounted) setIsChecking(false);
        return;
      }

      // Se usuário já autenticado e cache recente
      const cacheTTL = 30_000; // 30s
      const now = Date.now();

      if (isAuthenticated && user && now - lastChecked < cacheTTL) {
        const roleNames = user.roles?.map(r => r.authority) || [];
        if (allowedRoles.length && !roleNames.some(r => allowedRoles.includes(r))) {
          router.replace("/unauthorized");
          return;
        }
        if (mounted) setIsChecking(false);
        return;
      }

      // checa sessão (evita múltiplas chamadas)
      const valid = await checkSession();
      if (!mounted) return;

      if (!valid) {
        router.replace("/login");
        return;
      }

      // verifica roles após autenticação
      const currentUser = useAuthStore.getState().user;
      const currentRoles = currentUser?.roles?.map(r => r.authority) || [];
      if (allowedRoles.length && !currentRoles.some(r => allowedRoles.includes(r))) {
        router.replace("/unauthorized");
        return;
      }

      if (mounted) setIsChecking(false);
    }

    verify();

    return () => {
      mounted = false;
    };
  }, [isAuthenticated, user, lastChecked, allowedRoles, requireAuth, router, checkSession]);

  if (isChecking || (requireAuth && loading)) {
    return <LoadingScreen />;
  }

  return <>{children}</>;
}
