'use client';

import Link from 'next/link';
import {
  BarChart3,
  Building2,
  FileText,
  LayoutDashboard,
  ListChecks,
  Settings,
  ShieldCheck,
  Users,
  Workflow,
} from 'lucide-react';
import { TSuperAdminView, type TSuperAdminDashboardProps } from '../../main';

const sections = [
  {
    title: 'Platform',
    items: [
      {
        icon: LayoutDashboard,
        label: 'Overview',
        value: TSuperAdminView.OVERVIEW,
      },
      {
        icon: Building2,
        label: 'Organizations',
        value: TSuperAdminView.ORGANIZATIONS,
      },
      {
        icon: Users,
        label: 'Users',
        value: TSuperAdminView.USERS,
      },
    ],
  },
  {
    title: 'Insurance',
    items: [
      {
        icon: ShieldCheck,
        label: 'Insurance Products',
        value: TSuperAdminView.INSURANCE_PRODUCTS,
      },
      {
        icon: FileText,
        label: 'Claim Forms',
        value: TSuperAdminView.CLAIM_FORMS,
      },
      {
        icon: Workflow,
        label: 'Workflows',
        value: TSuperAdminView.WORKFLOWS,
      },
    ],
  },
  {
    title: 'Claims',
    items: [
      {
        icon: ListChecks,
        label: 'All Claims',
        value: TSuperAdminView.CLAIMS,
      },
    ],
  },
  {
    title: 'Insights',
    items: [
      {
        icon: BarChart3,
        label: 'Reports',
        value: TSuperAdminView.REPORTS,
      },
      {
        icon: FileText,
        label: 'Audit Logs',
        value: TSuperAdminView.AUDIT_LOGS,
      },
      {
        icon: Settings,
        label: 'Platform Settings',
        value: TSuperAdminView.SETTINGS,
      },
    ],
  },
];

export function SuperAdminSideNavs({ view }: TSuperAdminDashboardProps) {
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
                <Link key={item.value} href={`/super-admin?view=${item.value}`}>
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
