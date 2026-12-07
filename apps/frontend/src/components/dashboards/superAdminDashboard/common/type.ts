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
