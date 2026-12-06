import type { Types } from 'mongoose';
import type { TBaseEntity } from './common.types.js';

export type TDocumentVerificationStatus = 'PENDING' | 'VERIFIED' | 'REJECTED';

export type TClaimDocumentFile = TBaseEntity & {
  organizationId: string | Types.ObjectId;
  claimId: string | Types.ObjectId;
  uploadedBy: string | Types.ObjectId;
  originalName: string;
  storedFileName: string;
  mimeType: string;
  fileSize: number;
  documentType: string;
  verificationStatus: TDocumentVerificationStatus;
  reviewerComment?: string;
  reviewedBy?: string | Types.ObjectId;
  reviewedAt?: Date;
};
