'use client';

import { useAuthContext } from '@/contexts';
import { Button } from '@/components';
import type { TSuperAdminDashboardProps } from '../main';

const headerContent: Record<string, { title: string; description: string }> = {
  overview: {
    title: 'Platform Overview',
    description: 'Monitor organizations, users, claims and platform performance.',
  },
  organizations: {
    title: 'Organizations',
    description: 'Manage insurance organizations and their access.',
  },
  users: {
    title: 'Platform Users',
    description: 'Manage users, roles and organization assignments.',
  },
  'insurance-products': {
    title: 'Insurance Products',
    description: 'Manage insurance products across organizations.',
  },
  'claim-forms': {
    title: 'Claim Forms',
    description: 'Manage claim form templates across organizations.',
  },
  workflows: {
    title: 'Approval Workflows',
    description: 'Manage approval workflow templates across organizations.',
  },
  claims: {
    title: 'All Claims',
    description: 'Monitor claims across all organizations.',
  },
  reports: {
    title: 'Platform Reports',
    description: 'Analyze claim volume, approvals and processing performance.',
  },
  'audit-logs': {
    title: 'Audit Logs',
    description: 'Review platform-wide claim and administrative activity.',
  },
  settings: {
    title: 'Platform Settings',
    description: 'Manage global platform configuration.',
  },
};

export function SuperAdminHeader(props: TSuperAdminDashboardProps) {
  const { view } = props;
  const { state, logout } = useAuthContext();

  const content = headerContent[view] ?? headerContent.overview;

  return (
    <header className="rounded-xl border border-(--secondary) bg-(--primary) p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-(--primary)">{content.title}</h1>

          <p className="text-sm text-(--secondary)">{content.description}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium text-(--primary)">{state.user?.name}</p>

            <p className="text-xs text-(--tertiary)">Super Admin</p>
          </div>

          <Button label="Logout" variant="outline" onClick={logout} />
        </div>
      </div>
    </header>
  );
}
