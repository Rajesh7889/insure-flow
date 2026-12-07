'use client';

import {
  OrganizationAdminHeader,
  OrganizationAdminDashboardViews,
  OrganizationAdminSideSection,
  TOrganizationAdminDashboardProps,
} from '../common';

export function OrganizationAdminDashboard(props: TOrganizationAdminDashboardProps) {
  return (
    <div className="flex min-h-screen bg-(--secondary)">
      <OrganizationAdminSideSection {...props} />

      <main className="w-full space-y-4 p-4 md:p-6">
        <OrganizationAdminHeader {...props} />

        <div className="min-h-[600px] rounded-md bg-(--primary) p-4 shadow-sm md:p-6">
          <OrganizationAdminDashboardViews {...props} />
        </div>
      </main>
    </div>
  );
}
