'use client';

import { useAuthContext } from '@/contexts';
import { Button } from '@/components';
import type { TReviewerDashboardProps } from './types';

const headerContent: Record<string, { title: string; description: string }> = {
  overview: {
    title: 'Reviewer Overview',
    description: 'Monitor pending approvals, decisions and escalation workload.',
  },
  'pending-approvals': {
    title: 'Pending Approvals',
    description: 'Claims awaiting your approval decision.',
  },
  'assigned-claims': {
    title: 'Assigned Claims',
    description: 'Claims assigned to you for review.',
  },
  'claim-details': {
    title: 'Claim Approval',
    description: 'Review claim information and make an approval decision.',
  },
  'approved-claims': {
    title: 'Approved Claims',
    description: 'Claims you have approved.',
  },
  'rejected-claims': {
    title: 'Rejected Claims',
    description: 'Claims you have rejected.',
  },
  'escalated-claims': {
    title: 'Escalated Claims',
    description: 'Claims escalated for senior review.',
  },
  documents: {
    title: 'Claim Documents',
    description: 'Review supporting claim documents.',
  },
  'workflow-history': {
    title: 'Workflow History',
    description: 'Review workflow transitions and decisions.',
  },
  reports: {
    title: 'Reviewer Reports',
    description: 'Review decision volume and approval performance.',
  },
  notifications: {
    title: 'Notifications',
    description: 'Approval requests and escalation alerts.',
  },
};

export function ReviewerHeader(props: TReviewerDashboardProps) {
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

            <p className="text-xs text-(--tertiary)">Reviewer</p>
          </div>

          <Button label="Logout" variant="outline" onClick={logout} />
        </div>
      </div>
    </header>
  );
}
