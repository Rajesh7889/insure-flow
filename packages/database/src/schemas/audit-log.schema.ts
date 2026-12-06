import { Schema, model, Document } from 'mongoose';
import type { TAuditLog } from '@org/validations';

export interface AuditLogDocument extends Document, Omit<TAuditLog, '_id'> {}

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
    },

    entityType: {
      type: String,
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
      required: [true, 'action is required'],
    },

    before: {
      type: Schema.Types.Mixed,
    },

    after: {
      type: Schema.Types.Mixed,
    },

    metadata: {
      type: Schema.Types.Mixed,
    },

    ipAddress: {
      type: String,
    },

    userAgent: {
      type: String,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

AuditLogSchema.index({ organizationId: 1, createdAt: -1 });

AuditLogSchema.index({ organizationId: 1, entityType: 1, entityId: 1 });

export const AuditLogModel = model<AuditLogDocument>('AuditLog', AuditLogSchema);
