import {
  CustomerHeader,
  CustomerDashboardViews,
  SideSection,
  TCustomerDashboardProps,
} from '../common';

export function CustomerDashboard(props: TCustomerDashboardProps) {
  return (
    <div className="flex min-h-screen bg-base-200">
      <SideSection {...props} />

      <main className="w-full space-y-4 p-4 md:p-6">
        <CustomerHeader {...props} />

        <div className="min-h-[600px] rounded-md bg-base-100 p-4 shadow-sm md:p-6">
          <CustomerDashboardViews {...props} />
        </div>
      </main>
    </div>
  );
}
