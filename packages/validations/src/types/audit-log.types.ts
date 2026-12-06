import { Types } from 'mongoose';
import type { TBaseEntity } from './common.types.js';

export type TAuditLog = TBaseEntity & {
  organizationId: string | Types.ObjectId;
  actorId: string | Types.ObjectId;
  entityType: string;
  entityId: string | Types.ObjectId;
  action: string;
  before?: Record<string, unknown> | null;
  after?: Record<string, unknown> | null;
  metadata?: Record<string, unknown> | null;
  ipAddress?: string;
  userAgent?: string;
};
