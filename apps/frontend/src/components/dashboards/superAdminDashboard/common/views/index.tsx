'use client';

import { OrganizationsView } from './organizations';
import { UsersView } from './users';
import { ClaimsView } from './allClaims';
import { TSuperAdminView, type TSuperAdminDashboardProps } from '../../main';

export function SuperAdminDashboardViews(props: TSuperAdminDashboardProps) {
  const { view } = props;

  switch (view) {
    case TSuperAdminView.ORGANIZATIONS:
      return <OrganizationsView />;

    case TSuperAdminView.USERS:
      return <UsersView />;

    case TSuperAdminView.CLAIMS:
      return <ClaimsView />;

    case TSuperAdminView.OVERVIEW:
    default:
      return <ClaimsView />;
  }
}
