import type { LucideIcon } from 'lucide-react';

export type TInsureFlowDomain =
  'dashboard' | 'products' | 'claims' | 'forms' | 'workflows' | 'reports';

export type TInsureFlowSectionId =
  'overview' | 'list' | 'details' | 'create' | 'update' | 'review' | 'builder';

export type TInsureFlowDashboardProps = {
  organizationId: string;
  domain?: TInsureFlowDomain;
  view?: TInsureFlowSectionId;
  productId?: string;
  claimId?: string;
  formId?: string;
  workflowId?: string;
  screen?: 'desktop' | 'mobile';
};

export type TInsureFlowNavItem = {
  icon: LucideIcon;
  label: string;
  href: string;
  isActive: boolean;
};

export type TInsureFlowNavSection = {
  title?: string;
  items: TInsureFlowNavItem[];
};
