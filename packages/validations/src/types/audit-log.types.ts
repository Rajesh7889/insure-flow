import type { Types } from 'mongoose';
import type { TBaseEntity } from './common.types.js';

export type TAuditAction =
  | 'CLAIM_CREATED'
  | 'CLAIM_SUBMITTED'
  | 'CLAIM_UPDATED'
  | 'CLAIM_APPROVED'
  | 'CLAIM_REJECTED'
  | 'CLAIM_INFORMATION_REQUESTED'
  | 'CLAIM_FORWARDED'
  | 'CLAIM_CANCELLED'
  | 'DOCUMENT_UPLOADED'
  | 'DOCUMENT_REVIEWED'
  | 'WORKFLOW_STAGE_CHANGED';

export type TAuditLog = TBaseEntity & {
  organizationId: string | Types.ObjectId;
  actorId: string | Types.ObjectId;
  entityType: 'CLAIM' | 'DOCUMENT' | 'USER' | 'WORKFLOW';
  entityId: string | Types.ObjectId;
  action: TAuditAction;
  previousState?: Record<string, unknown>;
  newState?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
};
