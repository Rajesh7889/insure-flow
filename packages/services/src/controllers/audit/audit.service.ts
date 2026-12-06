import { Types } from 'mongoose';
import { AuditLogModel } from '@org/database';
import type { TAuditAction } from '@org/validations';

export type TCreateAuditLogInput = {
  organizationId: string;
  actorId: string;
  entityType: 'CLAIM' | 'DOCUMENT' | 'USER' | 'WORKFLOW';
  entityId: string;
  action: TAuditAction;
  previousState?: Record<string, unknown>;
  newState?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
};

export class AuditService {
  async createAuditLog(input: TCreateAuditLogInput): Promise<void> {
    await AuditLogModel.create({
      organizationId: new Types.ObjectId(input.organizationId),
      actorId: new Types.ObjectId(input.actorId),
      entityType: input.entityType,
      entityId: new Types.ObjectId(input.entityId),
      action: input.action,
      previousState: input.previousState,
      newState: input.newState,
      metadata: input.metadata,
      ipAddress: input.ipAddress,
      userAgent: input.userAgent,
    });
  }
}
