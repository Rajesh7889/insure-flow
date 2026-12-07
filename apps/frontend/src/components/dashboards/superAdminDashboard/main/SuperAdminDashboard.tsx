'use client';

import { SuperAdminHeader, SuperAdminSideSection, SuperAdminDashboardViews } from '../common';

export enum TSuperAdminView {
  OVERVIEW = 'overview',
  ORGANIZATIONS = 'organizations',
  USERS = 'users',
  INSURANCE_PRODUCTS = 'insurance-products',
  CLAIM_FORMS = 'claim-forms',
  WORKFLOWS = 'workflows',
  CLAIMS = 'claims',
  REPORTS = 'reports',
  AUDIT_LOGS = 'audit-logs',
  SETTINGS = 'settings',
}

export type TSuperAdminDashboardProps = {
  view: TSuperAdminView;
  operation?: 'create' | 'update' | 'details' | 'delete';
  recordId?: string;
};

export function SuperAdminDashboard(props: TSuperAdminDashboardProps) {
  return (
    <div className="flex min-h-screen bg-(--secondary)">
      <SuperAdminSideSection {...props} />

      <main className="w-full space-y-4 p-4 md:p-6">
        <SuperAdminHeader {...props} />

        <div className="min-h-[600px] rounded-xl bg-(--primary) p-4 shadow-sm md:p-6">
          <SuperAdminDashboardViews {...props} />
        </div>
      </main>
    </div>
  );
}
