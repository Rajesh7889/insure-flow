export enum TCustomerView {
  OVERVIEW = 'overview',
  MY_CLAIMS = 'my-claims',
  NEW_CLAIM = 'new-claim',
  CLAIM_DETAILS = 'claim-details',
  REQUESTED_INFO = 'requested-info',
  NOTIFICATIONS = 'notifications',
  PROFILE = 'profile',
  SUPPORT = 'support',
}

export type TCustomerDashboardProps = {
  view: TCustomerView;
  operation?: 'create' | 'details';
  claimId?: string;
};
