'use client';

import { PendingApprovalsView } from './pendingApprovals';
import { ClaimApprovalView } from './claimDetails';
import { TReviewerView, type TReviewerDashboardProps } from '@/components/reviewer/common';

export function ReviewerDashboardViews(props: TReviewerDashboardProps) {
  const { view, claimId } = props;

  switch (view) {
    case TReviewerView.PENDING_APPROVALS:
      return <PendingApprovalsView />;

    case TReviewerView.CLAIM_DETAILS:
      return claimId ? <ClaimApprovalView claimId={claimId} /> : <PendingApprovalsView />;

    case TReviewerView.OVERVIEW:
    default:
      return <PendingApprovalsView />;
  }
}
