// hooks/useAuth.ts
import { useEffect } from 'react';
import { useAuthStore } from '@/contexts/AuthStore'; 

export const useAuth = () => {
  const { isAuthenticated, loading, user, checkSession } = useAuthStore();

  useEffect(() => {
    // Verificação automática apenas se não estiver carregando e não autenticado
    if (!loading && !isAuthenticated) {
      checkSession().catch(console.error);
    }
  }, [isAuthenticated, loading, checkSession]);

  return { isAuthenticated, loading, user, checkSession };
};