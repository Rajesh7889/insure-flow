import type { Types } from 'mongoose';
import type { TBaseEntity } from './common.types.js';

export type TNotificationType =
  | 'CLAIM_ASSIGNED'
  | 'CLAIM_APPROVED'
  | 'CLAIM_REJECTED'
  | 'CLAIM_INFORMATION_REQUESTED'
  | 'CLAIM_FORWARDED'
  | 'DOCUMENT_REVIEWED';

export type TNotification = TBaseEntity & {
  organizationId: string | Types.ObjectId;
  recipientId: string | Types.ObjectId;
  type: TNotificationType;
  title: string;
  message: string;
  entityType: 'CLAIM' | 'DOCUMENT';
  entityId: string | Types.ObjectId;
  isRead: boolean;
  readAt?: Date;
};
