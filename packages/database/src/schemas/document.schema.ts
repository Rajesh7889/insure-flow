import { Schema, model, type Document, type Types } from 'mongoose';
import type { TClaimDocumentFile, TDocumentVerificationStatus } from '@org/validations';

export interface ClaimDocumentFileDocument extends Document, Omit<TClaimDocumentFile, '_id'> {
  organizationId: Types.ObjectId;
  claimId: Types.ObjectId;
  uploadedBy: Types.ObjectId;
  reviewedBy?: Types.ObjectId;
}

const ClaimDocumentFileSchema = new Schema<ClaimDocumentFileDocument>(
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
    uploadedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'uploadedBy is required'],
    },
    originalName: {
      type: String,
      required: [true, 'original file name is required'],
      trim: true,
      maxlength: 255,
    },
    storedFileName: {
      type: String,
      required: [true, 'stored file name is required'],
      trim: true,
    },
    mimeType: {
      type: String,
      required: [true, 'mime type is required'],
      trim: true,
    },
    fileSize: {
      type: Number,
      required: [true, 'file size is required'],
      min: 1,
    },
    documentType: {
      type: String,
      required: [true, 'document type is required'],
      trim: true,
      maxlength: 100,
    },
    verificationStatus: {
      type: String,
      enum: ['PENDING', 'VERIFIED', 'REJECTED'] as TDocumentVerificationStatus[],
      default: 'PENDING',
      index: true,
    },
    reviewerComment: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
    reviewedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    reviewedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

ClaimDocumentFileSchema.index({
  organizationId: 1,
  claimId: 1,
  createdAt: -1,
});

export const ClaimDocumentFileModel = model<ClaimDocumentFileDocument>(
  'ClaimDocumentFile',
  ClaimDocumentFileSchema,
);
