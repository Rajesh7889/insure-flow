import { Schema, model, type Document, type Types } from 'mongoose';
import type { TAuditAction, TAuditLog } from '@org/validations';

export interface AuditLogDocument extends Document, Omit<TAuditLog, '_id'> {
  organizationId: Types.ObjectId;
  actorId: Types.ObjectId;
  entityId: Types.ObjectId;
}

const AuditLogSchema = new Schema<AuditLogDocument>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'organizationId is required'],
      index: true,
    },
    actorId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'actorId is required'],
      index: true,
    },
    entityType: {
      type: String,
      enum: ['CLAIM', 'DOCUMENT', 'USER', 'WORKFLOW'],
      required: [true, 'entityType is required'],
      index: true,
    },
    entityId: {
      type: Schema.Types.ObjectId,
      required: [true, 'entityId is required'],
      index: true,
    },
    action: {
      type: String,
      enum: [
        'CLAIM_CREATED',
        'CLAIM_SUBMITTED',
        'CLAIM_UPDATED',
        'CLAIM_APPROVED',
        'CLAIM_REJECTED',
        'CLAIM_INFORMATION_REQUESTED',
        'CLAIM_FORWARDED',
        'CLAIM_CANCELLED',
        'DOCUMENT_UPLOADED',
        'DOCUMENT_REVIEWED',
        'WORKFLOW_STAGE_CHANGED',
      ] as TAuditAction[],
      required: [true, 'audit action is required'],
      index: true,
    },
    previousState: {
      type: Schema.Types.Mixed,
    },
    newState: {
      type: Schema.Types.Mixed,
    },
    metadata: {
      type: Schema.Types.Mixed,
    },
    ipAddress: {
      type: String,
      trim: true,
    },
    userAgent: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

AuditLogSchema.index({
  organizationId: 1,
  entityType: 1,
  entityId: 1,
  createdAt: -1,
});

export const AuditLogModel = model<AuditLogDocument>('AuditLog', AuditLogSchema);
