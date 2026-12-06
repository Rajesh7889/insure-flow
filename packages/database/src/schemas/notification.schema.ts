import { Schema, model, Document } from 'mongoose';
import type { TNotification, TNotificationType } from '@org/validations';

export interface NotificationDocument extends Document, Omit<TNotification, '_id'> {}

const NotificationSchema = new Schema<NotificationDocument>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'organizationId is required'],
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'userId is required'],
      index: true,
    },
    claimId: {
      type: Schema.Types.ObjectId,
      ref: 'Claim',
    },
    type: {
      type: String,
      enum: [
        'CLAIM_ASSIGNED',
        'CLAIM_APPROVED',
        'CLAIM_REJECTED',
        'INFORMATION_REQUESTED',
        'CLAIM_SUBMITTED',
        'DOCUMENT_UPLOADED',
      ] as TNotificationType[],
      required: [true, 'notification type is required'],
    },
    title: {
      type: String,
      required: [true, 'title is required'],
      trim: true,
    },
    message: {
      type: String,
      required: [true, 'message is required'],
      trim: true,
    },
    readAt: Date,
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

NotificationSchema.index({
  organizationId: 1,
  userId: 1,
  readAt: 1,
});

export const NotificationModel = model<NotificationDocument>('Notification', NotificationSchema);
