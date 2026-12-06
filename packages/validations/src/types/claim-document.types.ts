import { Types } from 'mongoose';
import type { TBaseEntity } from './common.types.js';
import { TDocumentStatus } from '../constants/index.js';

export type TClaimDocument = TBaseEntity & {
  organizationId: string | Types.ObjectId;
  claimId: string | Types.ObjectId;
  uploadedById: string | Types.ObjectId;
  originalName: string;
  storagePath: string;
  mimeType: string;
  size: number;
  documentType: string;
  verificationStatus: TDocumentStatus;
  reviewerComment?: string;
  reviewedById?: string | Types.ObjectId;
  reviewedAt?: Date;
};
