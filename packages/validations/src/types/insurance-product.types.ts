import { Types } from 'mongoose';
import type { TBaseEntity } from './common.types.js';

export type TInsuranceType = 'VEHICLE' | 'PROPERTY' | 'TRAVEL' | 'HEALTH' | 'LIFE';

export type TCoverageLimit = {
  label: string;
  amount: number;
  currency: string;
};

export type TEligibilityRule = {
  field: string;
  operator: 'EQUALS' | 'NOT_EQUALS' | 'GREATER_THAN' | 'LESS_THAN' | 'IN' | 'NOT_IN';
  value: string | number | boolean | Array<string | number>;
};

export type TInsuranceProduct = TBaseEntity & {
  organizationId: string | Types.ObjectId;
  name: string;
  type: TInsuranceType;
  description?: string;
  eligibilityRules: TEligibilityRule[];
  coverageLimits: TCoverageLimit[];
  requiredDocumentTypes: string[];
  activeFormVersionId?: string | Types.ObjectId;
  activeWorkflowVersionId?: string | Types.ObjectId;
  isActive: boolean;
};
