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
import { TOrganizationAdminView, type TOrganizationAdminDashboardProps } from '../../main';

const sections = [
  {
    title: 'Organization',
    items: [
      {
        icon: LayoutDashboard,
        label: 'Overview',
        value: TOrganizationAdminView.OVERVIEW,
      },
      {
        icon: Building2,
        label: 'Organization Profile',
        value: TOrganizationAdminView.ORGANIZATION_PROFILE,
      },
      {
        icon: Users,
        label: 'Users',
        value: TOrganizationAdminView.USERS,
      },
    ],
  },
  {
    title: 'Insurance',
    items: [
      {
        icon: ShieldCheck,
        label: 'Insurance Products',
        value: TOrganizationAdminView.INSURANCE_PRODUCTS,
      },
      {
        icon: FileText,
        label: 'Claim Forms',
        value: TOrganizationAdminView.CLAIM_FORMS,
      },
      {
        icon: FileText,
        label: 'Form Builder',
        value: TOrganizationAdminView.FORM_BUILDER,
      },
      {
        icon: Workflow,
        label: 'Workflows',
        value: TOrganizationAdminView.WORKFLOWS,
      },
      {
        icon: Workflow,
        label: 'Workflow Builder',
        value: TOrganizationAdminView.WORKFLOW_BUILDER,
      },
    ],
  },
  {
    title: 'Claims',
    items: [
      {
        icon: ListChecks,
        label: 'All Claims',
        value: TOrganizationAdminView.CLAIMS,
      },
      {
        icon: FileText,
        label: 'Documents',
        value: TOrganizationAdminView.DOCUMENTS,
      },
    ],
  },
  {
    title: 'Insights',
    items: [
      {
        icon: BarChart3,
        label: 'Reports',
        value: TOrganizationAdminView.REPORTS,
      },
      {
        icon: FileText,
        label: 'Audit Logs',
        value: TOrganizationAdminView.AUDIT_LOGS,
      },
      {
        icon: Settings,
        label: 'Settings',
        value: TOrganizationAdminView.SETTINGS,
      },
    ],
  },
];

export function OrganizationAdminSideNavs({ view }: TOrganizationAdminDashboardProps) {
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
                <Link key={item.value} href={`/organization-admin?view=${item.value}`}>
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
