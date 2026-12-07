'use client';
export enum TClaimsOfficerView {
  OVERVIEW = 'overview',
  ASSIGNED_CLAIMS = 'assigned-claims',
  ALL_CLAIMS = 'all-claims',
  CLAIM_DETAILS = 'claim-details',
  PENDING_REVIEW = 'pending-review',
  REQUESTED_INFO = 'requested-info',
  DOCUMENTS = 'documents',
  WORKFLOW_HISTORY = 'workflow-history',
  REPORTS = 'reports',
  NOTIFICATIONS = 'notifications',
}

export type TClaimsOfficerDashboardProps = {
  view: TClaimsOfficerView;
  operation?: 'details';
  claimId?: string;
};

import { OfficerHeader, OfficerSideSection, OfficerDashboardViews } from '../common';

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
