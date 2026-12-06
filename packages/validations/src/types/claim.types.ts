import { Types } from 'mongoose';
import type { TBaseEntity } from './common.types.js';
import { TClaimStatus } from '../constants/index.js';

export type TClaimAction =
  | 'CREATED'
  | 'SUBMITTED'
  | 'APPROVED'
  | 'REJECTED'
  | 'REQUEST_INFORMATION'
  | 'FORWARDED'
  | 'DOCUMENT_UPLOADED'
  | 'ESCALATED';

export type TClaimHistory = {
  action: TClaimAction;
  actorId: string | Types.ObjectId;
  fromStageId?: string;
  toStageId?: string;
  comment?: string;
  metadata?: Record<string, unknown>;
  occurredAt: Date;
};

export type TClaim = TBaseEntity & {
  organizationId: string | Types.ObjectId;
  customerId: string | Types.ObjectId;
  productId: string | Types.ObjectId;
  formVersionId: string | Types.ObjectId;
  workflowVersionId: string | Types.ObjectId;
  formSnapshot: Record<string, unknown>;
  workflowSnapshot: Record<string, unknown>;
  formData: Record<string, unknown>;
  amount: number;
  approvedAmount: number;
  status: TClaimStatus;
  currentStageId?: string;
  assignedReviewerId?: string | Types.ObjectId;
  submittedAt?: Date;
  completedAt?: Date;
  dueAt?: Date;
  history: TClaimHistory[];
};
