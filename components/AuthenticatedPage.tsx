"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/contexts/AuthStore";

type Props = {
  children: React.ReactNode;
  loadingComponent?: React.ReactNode;
  allowedRoles?: string[];
};

export default function AuthenticatedPage({ children, loadingComponent, allowedRoles }: Props) {
  const router = useRouter();
  const { isAuthenticated, loading, user } = useAuthStore();
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }

      if (allowedRoles && user && !user.roles?.some(role => allowedRoles.includes(role))) {
        router.push("/unauthorized");
        return;
      }

      // Só renderiza o conteúdo se passou por todas as verificações
      setShouldRender(true);
    }
  }, [loading, isAuthenticated, user, allowedRoles, router]);

  // Não mostra nada enquanto verifica - evita o flash
  if (loading || !shouldRender) {
    return (
      loadingComponent || (
        <div className="flex justify-center items-center h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500" />
        </div>
      )
    );
  }

  return <>{children}</>;
}