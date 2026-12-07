import { CustomerHeader, CustomerDashboardViews, SideSection } from '../common';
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

export function CustomerDashboard(props: TCustomerDashboardProps) {
  return (
    <div className="flex min-h-screen bg-base-200">
      <SideSection {...props} />

      <main className="w-full space-y-4 p-4 md:p-6">
        <CustomerHeader {...props} />

        <div className="min-h-[600px] rounded-xl bg-base-100 p-4 shadow-sm md:p-6">
          <CustomerDashboardViews {...props} />
        </div>
      </main>
    </div>
  );
}
