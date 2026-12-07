'use client';

import {
  OrganizationAdminHeader,
  OrganizationAdminDashboardViews,
  OrganizationAdminSideSection,
} from '../common';

export enum TOrganizationAdminView {
  OVERVIEW = 'overview',
  ORGANIZATION_PROFILE = 'organization-profile',
  USERS = 'users',
  INSURANCE_PRODUCTS = 'insurance-products',
  CLAIM_FORMS = 'claim-forms',
  FORM_BUILDER = 'form-builder',
  WORKFLOWS = 'workflows',
  WORKFLOW_BUILDER = 'workflow-builder',
  CLAIMS = 'claims',
  DOCUMENTS = 'documents',
  REPORTS = 'reports',
  AUDIT_LOGS = 'audit-logs',
  SETTINGS = 'settings',
}

export type TOrganizationAdminDashboardProps = {
  view: TOrganizationAdminView;
  operation?: 'create' | 'update' | 'details' | 'delete';
  recordId?: string;
};

export function OrganizationAdminDashboard(props: TOrganizationAdminDashboardProps) {
  return (
    <div className="flex min-h-screen bg-(--secondary)">
      <OrganizationAdminSideSection {...props} />

      <main className="w-full space-y-4 p-4 md:p-6">
        <OrganizationAdminHeader {...props} />

        <div className="min-h-[600px] rounded-xl bg-(--primary) p-4 shadow-sm md:p-6">
          <OrganizationAdminDashboardViews {...props} />
        </div>
      </main>
    </div>
  );
}
