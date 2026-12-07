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
