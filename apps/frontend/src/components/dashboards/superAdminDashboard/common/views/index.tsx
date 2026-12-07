'use client';

import { OrganizationsView } from './organizations';
import { UsersView } from './users';
import { ClaimsView } from './allClaims';
import { OverviewView } from './platformOverview';
import { InsuranceProductsView } from './insuranceProducts';
import { TSuperAdminView, type TSuperAdminDashboardProps } from '../type';

export function SuperAdminDashboardViews(props: TSuperAdminDashboardProps) {
  const { view } = props;

  switch (view) {
    case TSuperAdminView.ORGANIZATIONS:
      return <OrganizationsView />;

    case TSuperAdminView.USERS:
      return <UsersView />;

    case TSuperAdminView.CLAIMS:
      return <ClaimsView />;

    case TSuperAdminView.INSURANCE_PRODUCTS:
      return <InsuranceProductsView />;

    case TSuperAdminView.OVERVIEW:
    default:
      return <OverviewView />;
  }
}
