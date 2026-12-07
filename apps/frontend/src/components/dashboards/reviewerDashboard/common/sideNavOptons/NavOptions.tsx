'use client';

import Link from 'next/link';
import {
  Bell,
  CheckCircle,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  ListChecks,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { TReviewerView, type TReviewerDashboardProps } from '../../main';

const sections = [
  {
    title: 'Approvals',
    items: [
      {
        icon: LayoutDashboard,
        label: 'Overview',
        value: TReviewerView.OVERVIEW,
      },
      {
        icon: ClipboardCheck,
        label: 'Pending Approvals',
        value: TReviewerView.PENDING_APPROVALS,
      },
      {
        icon: ListChecks,
        label: 'Assigned Claims',
        value: TReviewerView.ASSIGNED_CLAIMS,
      },
    ],
  },
  {
    title: 'Decisions',
    items: [
      {
        icon: CheckCircle,
        label: 'Approved Claims',
        value: TReviewerView.APPROVED_CLAIMS,
      },
      {
        icon: XCircle,
        label: 'Rejected Claims',
        value: TReviewerView.REJECTED_CLAIMS,
      },
      {
        icon: TrendingUp,
        label: 'Escalated Claims',
        value: TReviewerView.ESCALATED_CLAIMS,
      },
    ],
  },
  {
    title: 'Review',
    items: [
      {
        icon: FileText,
        label: 'Documents',
        value: TReviewerView.DOCUMENTS,
      },
      {
        icon: FileText,
        label: 'Workflow History',
        value: TReviewerView.WORKFLOW_HISTORY,
      },
    ],
  },
  {
    title: 'Account',
    items: [
      {
        icon: Bell,
        label: 'Notifications',
        value: TReviewerView.NOTIFICATIONS,
      },
    ],
  },
];

export function ReviewerSideNavs({ view }: TReviewerDashboardProps) {
  return (
    <nav className="mt-6 w-full space-y-5 overflow-y-auto px-2">
      {sections.map((section) => (
        <div key={section.title}>
          <h4 className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-(--tertiary)">
            {section.title}
          </h4>

          <div className="space-y-1">
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = view === item.value;

              return (
                <Link key={item.value} href={`/reviewer?view=${item.value}`}>
                  <div
                    className={`flex items-center gap-2 rounded-lg p-2 text-sm transition ${
                      isActive ? 'bg-(--theme) text-(--primary)' : 'hover:bg-(--secondary)'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
