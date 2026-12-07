'use client';

import {
  SuperAdminHeader,
  SuperAdminSideSection,
  SuperAdminDashboardViews,
  TSuperAdminDashboardProps,
} from '../common';

export function SuperAdminDashboard(props: TSuperAdminDashboardProps) {
  return (
    <div className="flex min-h-screen bg-(--secondary)">
      <SuperAdminSideSection {...props} />

      <main className="w-full space-y-4 p-4 md:p-6">
        <SuperAdminHeader {...props} />

        <div className="min-h-[600px] rounded-md bg-(--primary) p-4 shadow-sm md:p-6">
          <SuperAdminDashboardViews {...props} />
        </div>
      </main>
    </div>
  );
}
