'use client';

import { useAuthContext } from '@/contexts';
import { Button } from '@/components';
import type { TCustomerDashboardProps } from './types';

const headerContent: Record<string, { title: string; description: string }> = {
  overview: {
    title: 'My Insurance Overview',
    description: 'Track your claims, approvals and pending actions.',
  },
  'my-claims': {
    title: 'My Claims',
    description: 'View and manage all insurance claims you have created.',
  },
  'new-claim': {
    title: 'Create New Claim',
    description: 'Select an insurance product and submit your claim details.',
  },
  'claim-details': {
    title: 'Claim Details',
    description: 'Review claim status, documents and workflow progress.',
  },
  'requested-info': {
    title: 'Requested Information',
    description: 'Respond to requests for additional claim information.',
  },
  notifications: {
    title: 'Notifications',
    description: 'Claim updates and important account notifications.',
  },
  profile: {
    title: 'My Profile',
    description: 'Manage your personal information and preferences.',
  },
  support: {
    title: 'Help & Support',
    description: 'Get help with insurance claims and policy questions.',
  },
};

export function CustomerHeader(props: TCustomerDashboardProps) {
  const { view } = props;
  const { state, logout } = useAuthContext();

  const content = headerContent[view] ?? headerContent.overview;

  return (
    <header className="rounded-md border border-base-300 bg-base-100 p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold">{content.title}</h1>

          <p className="text-sm text-base-content/70">{content.description}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium">{state.user?.name}</p>

            <p className="text-xs text-base-content/60">Customer</p>
          </div>

          <Button label="Logout" variant="outline" onClick={logout} />
        </div>
      </div>
    </header>
  );
}
