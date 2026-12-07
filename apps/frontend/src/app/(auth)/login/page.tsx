'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/contexts';
import { Button } from '@/components';

export default function LoginPage() {
  const router = useRouter();
  const { state, login, clearError } = useAuthContext();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearError();

    try {
      const res = await login({ email, password });

      // const user = state.user;
      // console.log(res);
      // if (user) {
      //   router.replace(getRoleDashboardRoute(user.role as TUserRole));

      //   return;
      // }
      // console.log(user);
      // router.replace('/customer?view=overview');
    } catch {
      // Error is already stored in auth context.
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-(--tertiary) p-4">
      <div className="card w-full max-w-md bg-gray-900 shadow-xl">
        <div className="card-body bg-(--secondary)">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-(--theme)">
              <span className="text-lg font-bold text-gray-100">IF</span>
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-100">InsureFlow</h1>

              <p className="text-sm text-gray-300">Insurance claims and approvals</p>
            </div>
          </div>

          <p className="mt-4 text-sm text-gray-300">
            Sign in to manage insurance claims and approvals.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text text-gray-300">Email</span>
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="input input-bordered w-full bg-(--tertiary) text-gray-100 placeholder-gray-500"
                placeholder="org.admin.1@insurance.com"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text text-gray-300">Password</span>
              </label>

              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="input input-bordered w-full bg-(--tertiary) text-gray-100 placeholder-gray-500"
                placeholder="Password123"
                required
              />
            </div>

            {state.error && (
              <div className="alert alert-error">
                <span>{state.error}</span>
              </div>
            )}

            <Button type="submit" label="Sign in" isLoading={state.isLoading} className="w-full" />
          </form>
        </div>
      </div>
    </main>
  );
}

export type TUserRole =
  'SUPER_ADMIN' | 'ORGANIZATION_ADMIN' | 'CLAIMS_OFFICER' | 'REVIEWER' | 'CUSTOMER';

const roleDashboardRoutes: Record<TUserRole, string> = {
  SUPER_ADMIN: '/super-admin?view=overview',
  ORGANIZATION_ADMIN: '/organization-admin?view=overview',
  CLAIMS_OFFICER: '/claims-officer?view=overview',
  REVIEWER: '/reviewer?view=overview',
  CUSTOMER: '/customer?view=overview',
};

export function getRoleDashboardRoute(role: TUserRole): string {
  return roleDashboardRoutes[role] ?? '/customer?view=overview';
}
