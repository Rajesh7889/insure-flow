import { Schema, model, Document } from 'mongoose';
import type { TClaimDocument, TDocumentStatus } from '@org/validations';

export interface ClaimDocumentDocument extends Document, Omit<TClaimDocument, '_id'> {}

const ClaimDocumentSchema = new Schema<ClaimDocumentDocument>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'organizationId is required'],
      index: true,
    },
    claimId: {
      type: Schema.Types.ObjectId,
      ref: 'Claim',
      required: [true, 'claimId is required'],
      index: true,
    },
    uploadedById: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'uploadedById is required'],
    },
    originalName: {
      type: String,
      required: [true, 'originalName is required'],
    },
    storagePath: {
      type: String,
      required: [true, 'storagePath is required'],
    },
    mimeType: {
      type: String,
      required: [true, 'mimeType is required'],
    },
    size: {
      type: Number,
      required: [true, 'size is required'],
      min: [1, 'file size must be greater than zero'],
    },
    documentType: {
      type: String,
      required: [true, 'documentType is required'],
    },
    verificationStatus: {
      type: String,
      enum: ['PENDING', 'VERIFIED', 'REJECTED'] as TDocumentStatus[],
      default: 'PENDING',
    },
    reviewerComment: String,
    reviewedById: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    reviewedAt: Date,
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

ClaimDocumentSchema.index({
  organizationId: 1,
  claimId: 1,
  createdAt: -1,
});

export const ClaimDocumentModel = model<ClaimDocumentDocument>(
  'ClaimDocument',
  ClaimDocumentSchema,
);
