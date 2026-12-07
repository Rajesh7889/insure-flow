'use client';

import { useAuthContext } from '@/contexts';
import { Button } from '@/components';
import type { TOrganizationAdminDashboardProps } from './types';

const headerContent: Record<string, { title: string; description: string }> = {
  overview: {
    title: 'Organization Overview',
    description: 'Monitor claims, approvals, processing performance and deadlines.',
  },
  'organization-profile': {
    title: 'Organization Profile',
    description: 'Manage organization details and configuration.',
  },
  users: {
    title: 'Organization Users',
    description: 'Manage users, roles and access within your organization.',
  },
  'insurance-products': {
    title: 'Insurance Products',
    description: 'Create and manage insurance products and coverage rules.',
  },
  'claim-forms': {
    title: 'Claim Forms',
    description: 'Manage dynamic claim forms and published versions.',
  },
  'form-builder': {
    title: 'Dynamic Form Builder',
    description: 'Create claim forms using fields, validation and conditional logic.',
  },
  workflows: {
    title: 'Approval Workflows',
    description: 'Manage multi-stage claim approval workflows.',
  },
  'workflow-builder': {
    title: 'Workflow Builder',
    description: 'Configure approval stages, conditions and escalation rules.',
  },
  claims: {
    title: 'Organization Claims',
    description: 'Monitor and manage claims across your organization.',
  },
  documents: {
    title: 'Claim Documents',
    description: 'Review uploaded claim evidence and verification status.',
  },
  reports: {
    title: 'Organization Reports',
    description: 'Analyze claim volume, approval rates and processing times.',
  },
  'audit-logs': {
    title: 'Audit Logs',
    description: 'Review claim actions, approvals and workflow transitions.',
  },
  settings: {
    title: 'Organization Settings',
    description: 'Configure organization-level preferences and policies.',
  },
};

export function OrganizationAdminHeader(props: TOrganizationAdminDashboardProps) {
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

            <p className="text-xs text-(--tertiary)">Organization Admin</p>
          </div>

          <Button label="Logout" variant="outline" onClick={logout} />
        </div>
      </div>
    </header>
  );
}
