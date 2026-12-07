'use client';

import { useAuthContext } from '@/contexts';
import { Button } from '@/components';
import type { TClaimsOfficerDashboardProps } from './types';

const headerContent: Record<string, { title: string; description: string }> = {
  overview: {
    title: 'Claims Officer Overview',
    description: 'Monitor assigned claims, pending reviews and approaching deadlines.',
  },
  'assigned-claims': {
    title: 'Assigned Claims',
    description: 'Claims currently assigned to you for review.',
  },
  'all-claims': {
    title: 'All Claims',
    description: 'Claims available for review within your organization.',
  },
  'claim-details': {
    title: 'Claim Review',
    description: 'Review claim information, documents and workflow progress.',
  },
  'pending-review': {
    title: 'Pending Review',
    description: 'Claims awaiting officer action.',
  },
  'requested-info': {
    title: 'Requested Information',
    description: 'Claims where additional information has been requested.',
  },
  documents: {
    title: 'Claim Documents',
    description: 'Verify supporting documents and add review comments.',
  },
  'workflow-history': {
    title: 'Workflow History',
    description: 'Review workflow transitions, decisions and comments.',
  },
  reports: {
    title: 'Officer Reports',
    description: 'Review workload and processing performance.',
  },
  notifications: {
    title: 'Notifications',
    description: 'Claim assignments, escalations and information requests.',
  },
};

export function OfficerHeader(props: TClaimsOfficerDashboardProps) {
  const { view } = props;
  const { state, logout } = useAuthContext();

  const content = headerContent[view] ?? headerContent.overview;

  return (
    <header className="rounded-md border border-(--secondary) bg-(--primary) p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-100">{content.title}</h1>

          <p className="text-sm text-gray-300">{content.description}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-100">{state.user?.name}</p>

            <p className="text-xs text-gray-500">Claims Officer</p>
          </div>

          <Button label="Logout" variant="outline" onClick={logout} />
        </div>
      </div>
    </header>
  );
}
