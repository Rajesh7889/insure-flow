'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthContext } from '@/contexts';

type TProtectedRouteProps = { children: React.ReactNode; allowedRoles?: string[] };

export function ProtectedRoute({ children, allowedRoles }: TProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { state } = useAuthContext();

  useEffect(() => {
    if (state.isLoading) {
      return;
    }

    if (!state.isAuthenticated || !state.user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(state.user.role)) {
      router.replace('/dashboard');
    }
  }, [state.isLoading, state.isAuthenticated, state.user, allowedRoles, pathname, router]);

  if (state.isLoading || !state.user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span className="loading loading-spinner loading-lg" />
      </div>
    );
  }

  return <>{children}</>;
}
