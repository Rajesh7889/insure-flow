import { Types } from 'mongoose';
import type { TBaseEntity } from './common.types.js';
import type { TUserRole } from './user.types.js';

export type TWorkflowVersionStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

export type TWorkflowConditionField = 'amount' | 'insuranceType' | 'formData';

export type TWorkflowCondition = {
  field: TWorkflowConditionField;
  formDataFieldId?: string;
  operator:
    | 'EQUALS'
    | 'NOT_EQUALS'
    | 'GREATER_THAN'
    | 'LESS_THAN'
    | 'GREATER_THAN_OR_EQUAL'
    | 'LESS_THAN_OR_EQUAL'
    | 'IN';
  value: string | number | boolean;
};

export type TWorkflowStage = {
  id: string;
  name: string;
  assignedRole: TUserRole;
  isFinalApproval: boolean;
  rejectionEndsWorkflow: boolean;
  escalationHours?: number;
  onApproveNextStageId?: string;
  onRejectStatus?: 'REJECTED' | 'AWAITING_INFORMATION';
  conditions: TWorkflowCondition[];
};

export type TWorkflowDefinition = TBaseEntity & {
  organizationId: string | Types.ObjectId;
  productId: string | Types.ObjectId;
  name: string;
  description?: string;
  version: number;
  status: TWorkflowVersionStatus;
  stages: TWorkflowStage[];
  publishedAt?: Date;
  archivedAt?: Date;
  createdBy: string | Types.ObjectId;
  publishedBy?: string | Types.ObjectId;
};
