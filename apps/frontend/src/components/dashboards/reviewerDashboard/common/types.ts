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
