export const USER_ROLES = [
  'SUPER_ADMIN',
  'ORGANIZATION_ADMIN',
  'CLAIMS_OFFICER',
  'REVIEWER',
  'CUSTOMER',
] as const;

export const CLAIM_STATUSES = [
  'DRAFT',
  'SUBMITTED',
  'UNDER_REVIEW',
  'AWAITING_INFORMATION',
  'APPROVED',
  'REJECTED',
  'CANCELLED',
] as const;

export const INSURANCE_TYPES = ['VEHICLE', 'PROPERTY', 'TRAVEL', 'HEALTH', 'LIFE'] as const;

export const DOCUMENT_STATUSES = ['PENDING', 'VERIFIED', 'REJECTED'] as const;

export const VERSION_STATUSES = ['DRAFT', 'PUBLISHED', 'ARCHIVED'] as const;

export const FORM_FIELD_TYPES = [];
