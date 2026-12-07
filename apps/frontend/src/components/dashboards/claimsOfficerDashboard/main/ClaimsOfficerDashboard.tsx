'use client';

import {
  OfficerHeader,
  OfficerSideSection,
  OfficerDashboardViews,
  TClaimsOfficerDashboardProps,
} from '../common';

export function ClaimsOfficerDashboard(props: TClaimsOfficerDashboardProps) {
  return (
    <div className="flex min-h-screen bg-(--secondary)">
      <OfficerSideSection {...props} />

      <main className="w-full space-y-4 p-4 md:p-6">
        <OfficerHeader {...props} />

        <div className="min-h-[600px] rounded-xl bg-(--primary) p-4 shadow-sm md:p-6">
          <OfficerDashboardViews {...props} />
        </div>
      </main>
    </div>
  );
}
