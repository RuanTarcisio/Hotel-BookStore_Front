"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/contexts/AuthStore";

type Props = {
  children: React.ReactNode;
  loadingComponent?: React.ReactNode;
  allowedRoles?: string[]; // <- define quais roles podem acessar
};

export default function AuthenticatedPage({ children, loadingComponent, allowedRoles }: Props) {
  const router = useRouter();
  const { isAuthenticated, loading, user } = useAuthStore();
  // assumindo que seu AuthStore guarda algo como { user: { role: "ADMIN" } }

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }

      if (allowedRoles && user && !user.roles?.some(role => allowedRoles.includes(role))) {
        router.push("/unauthorized"); // página de "acesso negado"
      }
    }
  }, [loading, isAuthenticated, user, allowedRoles, router]);

  if (loading) {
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
