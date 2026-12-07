'use client';

import Link from 'next/link';
import {
  Bell,
  ClipboardList,
  FileText,
  LayoutDashboard,
  ListChecks,
  MessageSquareWarning,
  Workflow,
} from 'lucide-react';
import { TClaimsOfficerView, type TClaimsOfficerDashboardProps } from '../../main';

const sections = [
  {
    title: 'Claims',
    items: [
      {
        icon: LayoutDashboard,
        label: 'Overview',
        value: TClaimsOfficerView.OVERVIEW,
      },
      {
        icon: ClipboardList,
        label: 'Assigned Claims',
        value: TClaimsOfficerView.ASSIGNED_CLAIMS,
      },
      {
        icon: ListChecks,
        label: 'All Claims',
        value: TClaimsOfficerView.ALL_CLAIMS,
      },
      {
        icon: MessageSquareWarning,
        label: 'Requested Information',
        value: TClaimsOfficerView.REQUESTED_INFO,
      },
    ],
  },
  {
    title: 'Review',
    items: [
      {
        icon: FileText,
        label: 'Documents',
        value: TClaimsOfficerView.DOCUMENTS,
      },
      {
        icon: Workflow,
        label: 'Workflow History',
        value: TClaimsOfficerView.WORKFLOW_HISTORY,
      },
    ],
  },
  {
    title: 'Account',
    items: [
      {
        icon: Bell,
        label: 'Notifications',
        value: TClaimsOfficerView.NOTIFICATIONS,
      },
    ],
  },
];

export function OfficerSideNavs({ view }: TClaimsOfficerDashboardProps) {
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
                <Link key={item.value} href={`/claims-officer?view=${item.value}`}>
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
