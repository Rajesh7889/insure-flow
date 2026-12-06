import { Schema, model, type Document, type Types } from 'mongoose';
import type { TNotification, TNotificationType } from '@org/validations';

export interface NotificationDocument extends Document, Omit<TNotification, '_id'> {
  organizationId: Types.ObjectId;
  recipientId: Types.ObjectId;
  entityId: Types.ObjectId;
}

const NotificationSchema = new Schema<NotificationDocument>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'organizationId is required'],
      index: true,
    },
    recipientId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'recipientId is required'],
      index: true,
    },
    type: {
      type: String,
      enum: [
        'CLAIM_ASSIGNED',
        'CLAIM_APPROVED',
        'CLAIM_REJECTED',
        'CLAIM_INFORMATION_REQUESTED',
        'CLAIM_FORWARDED',
        'DOCUMENT_REVIEWED',
      ] as TNotificationType[],
      required: [true, 'notification type is required'],
      index: true,
    },
    title: {
      type: String,
      required: [true, 'notification title is required'],
      trim: true,
      maxlength: 200,
    },
    message: {
      type: String,
      required: [true, 'notification message is required'],
      trim: true,
      maxlength: 1000,
    },
    entityType: {
      type: String,
      enum: ['CLAIM', 'DOCUMENT'],
      required: [true, 'entityType is required'],
    },
    entityId: {
      type: Schema.Types.ObjectId,
      required: [true, 'entityId is required'],
      index: true,
    },
    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
    readAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

NotificationSchema.index({
  organizationId: 1,
  recipientId: 1,
  isRead: 1,
  createdAt: -1,
});

export const NotificationModel = model<NotificationDocument>('Notification', NotificationSchema);
