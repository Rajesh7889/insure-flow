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
      await login({ email, password });
      router.replace('/dashboard');
    } catch {
      // Error is already stored in auth context.
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-base-200 p-4">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body">
          <h1 className="card-title text-2xl">InsureFlow</h1>

          <p className="text-base-content/70">Sign in to manage insurance claims and approvals.</p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="input input-bordered w-full"
                placeholder="org.admin.1@insurance.com"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>

              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="input input-bordered w-full"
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
    </div>
  );
}
