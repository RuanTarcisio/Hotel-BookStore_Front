'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/contexts/AuthStore';
import { useRouter } from 'next/navigation';
import { IoShieldCheckmark, IoAlertCircle, IoTime } from "react-icons/io5";
import Link from 'next/link';

export default function OAuthCallbackPage() {
  const { isAuthenticated, loading, checkSession } = useAuthStore();
  const router = useRouter();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  // useEffect(() => {
  //   (async () => {
  //     await checkSession();
  //   })();
  // }, [checkSession]);

  useEffect(() => {
    if (loading) {
      setStatus('loading');
      return;
    }
    setStatus(isAuthenticated ? 'success' : 'error');

    if (!loading) {
      const redirectUrl = isAuthenticated ? '/' : '/login';
      const timer = setTimeout(() => router.push(redirectUrl), 2000);
      return () => clearTimeout(timer);
    }
  }, [loading, isAuthenticated, router]);

  const renderContent = () => {
    switch (status) {
      case 'loading':
        return (
          <>
            <IoTime className='text-9xl text-blue-500 animate-pulse' />
            <p className='text-lg'>Verificando sua sessão...</p>
          </>
        );
      case 'error':
        return (
          <>
            <IoAlertCircle className='text-9xl text-red-500' />
            <h2 className='text-4xl font-bold'>Autenticação Falhou</h2>
            <p className='text-lg'>Falha ao verificar autenticação.</p>
            <Link href="/login" className='mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg'>
              Voltar ao Login
            </Link>
          </>
        );
      case 'success':
        return (
          <>
            <IoShieldCheckmark className='text-9xl text-green-500' />
            <h2 className='text-4xl font-bold'>Bem-vindo de volta!</h2>
            <p className='text-lg'>Redirecionando...</p>
            <Link href="/" className='mt-4 px-6 py-2 bg-green-500 text-white rounded-lg'>
              Ir agora
            </Link>
          </>
        );
    }
  };

  return (
    <div className='flex h-screen w-full justify-center items-center flex-col gap-8'>
      {renderContent()}
    </div>
  );
}
