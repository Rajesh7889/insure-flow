'use client';

import Link from 'next/link';
import { useAuthContext } from '@/contexts';
import { Button } from '@/components';

export default function HomePage() {
  const { state } = useAuthContext();

  return (
    <main className="flex min-h-screen items-center justify-center bg-(--secondary) p-4">
      <div className="card w-full max-w-3xl bg-(--primary) shadow-xl">
        <div className="card-body text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-(--theme) text-gray-100">
            <span className="text-2xl font-bold">IF</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold text-gray-100">InsureFlow</h1>

          <p className="text-gray-300">
            Multi-tenant insurance claims, dynamic forms and configurable approval workflows.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {state.user ? (
              <>
                <Link href="/customer?view=overview">
                  <Button label="Customer Dashboard" />
                </Link>

                <Link href="/claims-officer?view=overview">
                  <Button label="Claims Officer Dashboard" variant="outline" />
                </Link>

                <Link href="/reviewer?view=overview">
                  <Button label="Reviewer Dashboard" variant="outline" />
                </Link>

                <Link href="/organization-admin?view=overview">
                  <Button label="Organization Admin" variant="outline" />
                </Link>

                <Link href="/super-admin?view=overview">
                  <Button label="Super Admin" variant="outline" />
                </Link>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button label="Sign In" />
                </Link>

                <Link href="/customer?view=overview">
                  <Button label="Customer Portal" variant="outline" />
                </Link>
              </>
            )}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-md border border-(--secondary) p-4">
              <h3 className="font-semibold text-gray-100">Dynamic Forms</h3>

              <p className="text-sm text-gray-300">Configure claim forms without code.</p>
            </div>

            <div className="rounded-md border border-(--secondary) p-4">
              <h3 className="font-semibold text-gray-100">Approval Workflows</h3>

              <p className="text-sm text-gray-300">Route claims through configurable stages.</p>
            </div>

            <div className="rounded-md border border-(--secondary) p-4">
              <h3 className="font-semibold text-gray-100">Claims Management</h3>

              <p className="text-sm text-gray-300">Track claims from submission to decision.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
