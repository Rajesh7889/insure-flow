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
