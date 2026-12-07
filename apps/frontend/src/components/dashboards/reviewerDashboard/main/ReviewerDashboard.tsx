'use client';

export enum TReviewerView {
  OVERVIEW = 'overview',
  PENDING_APPROVALS = 'pending-approvals',
  ASSIGNED_CLAIMS = 'assigned-claims',
  CLAIM_DETAILS = 'claim-details',
  APPROVED_CLAIMS = 'approved-claims',
  REJECTED_CLAIMS = 'rejected-claims',
  ESCALATED_CLAIMS = 'escalated-claims',
  DOCUMENTS = 'documents',
  WORKFLOW_HISTORY = 'workflow-history',
  REPORTS = 'reports',
  NOTIFICATIONS = 'notifications',
}

export type TReviewerDashboardProps = {
  view: TReviewerView;
  operation?: 'details';
  claimId?: string;
};

import { ReviewerHeader, ReviewerSideSection, ReviewerDashboardViews } from '../common';

export function ReviewerDashboard(props: TReviewerDashboardProps) {
  return (
    <div className="flex min-h-screen bg-(--secondary)">
      <ReviewerSideSection {...props} />

      <main className="w-full space-y-4 p-4 md:p-6">
        <ReviewerHeader {...props} />

        <div className="min-h-[600px] rounded-xl bg-(--primary) p-4 shadow-sm md:p-6">
          <ReviewerDashboardViews {...props} />
        </div>
      </main>
    </div>
  );
}
