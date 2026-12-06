import { Types } from 'mongoose';
import type { TBaseEntity } from './common.types.js';

export type TNotificationType =
  | 'CLAIM_ASSIGNED'
  | 'CLAIM_APPROVED'
  | 'CLAIM_REJECTED'
  | 'INFORMATION_REQUESTED'
  | 'CLAIM_SUBMITTED'
  | 'DOCUMENT_UPLOADED';

export type TNotification = TBaseEntity & {
  organizationId: string | Types.ObjectId;
  userId: string | Types.ObjectId;
  claimId?: string | Types.ObjectId;
  type: TNotificationType;
  title: string;
  message: string;
  readAt?: Date;
};
