export const USER_ROLES = [
  'SUPER_ADMIN',
  'ORGANIZATION_ADMIN',
  'CLAIMS_OFFICER',
  'REVIEWER',
  'CUSTOMER',
] as const;

export type TUserRole = (typeof USER_ROLES)[number];

export const CLAIM_STATUSES = [
  'DRAFT',
  'SUBMITTED',
  'UNDER_REVIEW',
  'AWAITING_INFORMATION',
  'APPROVED',
  'REJECTED',
  'CANCELLED',
] as const;

export type TClaimStatus = (typeof CLAIM_STATUSES)[number];

export const INSURANCE_TYPES = [
  'VEHICLE',
  'PROPERTY',
  'TRAVEL',
  'HEALTH',
  'LIFE',
] as const;

export type TInsuranceType = (typeof INSURANCE_TYPES)[number];

export const DOCUMENT_STATUSES = [
  'PENDING',
  'VERIFIED',
  'REJECTED',
] as const;

export type TDocumentStatus = (typeof DOCUMENT_STATUSES)[number];

export const FORM_FIELD_TYPES = [
  'TEXT',
  'NUMBER',
  'DATE',
  'DROPDOWN',
  'CHECKBOX',
  'RADIO',
  'FILE_UPLOAD',
  'REPEATABLE_GROUP',
] as const;

export type TFormFieldType = (typeof FORM_FIELD_TYPES)[number];

export const FORM_VERSION_STATUSES = [
  'DRAFT',
  'PUBLISHED',
  'ARCHIVED',
] as const;

export type TFormVersionStatus = (typeof FORM_VERSION_STATUSES)[number];

export const WORKFLOW_VERSION_STATUSES = [
  'DRAFT',
  'PUBLISHED',
  'ARCHIVED',
] as const;

export type TWorkflowVersionStatus = (typeof WORKFLOW_VERSION_STATUSES)[number];

export const WORKFLOW_ACTIONS = [
  'APPROVE',
  'REJECT',
  'REQUEST_INFORMATION',
  'FORWARD',
] as const;

export type TWorkflowAction = (typeof WORKFLOW_ACTIONS)[number];