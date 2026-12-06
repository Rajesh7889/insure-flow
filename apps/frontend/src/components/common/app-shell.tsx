import Link from 'next/link';
import type { ReactNode } from 'react';

const navigationItems = [
  {
    label: 'Dashboard',
    href: '/dashboard',
  },
  {
    label: 'Insurance Products',
    href: '/insurance-products',
  },
  {
    label: 'Claims',
    href: '/claims',
  },
  {
    label: 'Forms',
    href: '/forms',
  },
  {
    label: 'Workflows',
    href: '/workflows',
  },
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-base-200">
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <Link href="/dashboard" className="btn btn-ghost text-lg font-semibold">
            InsureFlow
          </Link>
        </div>

        <div className="flex-none">
          <button type="button" className="btn btn-ghost">
            Logout
          </button>
        </div>
      </div>

      <div className="drawer lg:drawer-open">
        <input id="insureflow-sidebar" type="checkbox" className="drawer-toggle" />

        <div className="drawer-content">
          <main className="p-4 md:p-6">{children}</main>
        </div>

        <div className="drawer-side">
          <label htmlFor="insureflow-sidebar" className="drawer-overlay" />

          <aside className="menu w-64 bg-base-100 p-4">
            <div className="mb-4 px-2">
              <p className="text-sm font-semibold text-base-content/70">Navigation</p>
            </div>

            <ul>
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </div>
  );
}
