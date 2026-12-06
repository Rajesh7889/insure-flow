import { Schema, model, Document } from 'mongoose';
import type { TClaim, TClaimAction, TClaimStatus } from '@org/validations';

export interface ClaimDocument extends Document, Omit<TClaim, '_id'> {}

const ClaimHistorySchema = new Schema(
  {
    action: {
      type: String,
      enum: [
        'CREATED',
        'SUBMITTED',
        'APPROVED',
        'REJECTED',
        'REQUEST_INFORMATION',
        'FORWARDED',
        'DOCUMENT_UPLOADED',
        'ESCALATED',
      ] as TClaimAction[],
      required: [true, 'history action is required'],
    },
    actorId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'history actorId is required'],
    },
    fromStageId: String,
    toStageId: String,
    comment: String,
    metadata: Schema.Types.Mixed,
    occurredAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false },
);

const ClaimSchema = new Schema<ClaimDocument>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'organizationId is required'],
      index: true,
    },
    customerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'customerId is required'],
      index: true,
    },
    productId: {
      type: Schema.Types.ObjectId,
      ref: 'InsuranceProduct',
      required: [true, 'productId is required'],
      index: true,
    },
    formVersionId: {
      type: Schema.Types.ObjectId,
      ref: 'FormDefinition',
      required: [true, 'formVersionId is required'],
    },
    workflowVersionId: {
      type: Schema.Types.ObjectId,
      ref: 'WorkflowDefinition',
      required: [true, 'workflowVersionId is required'],
    },
    formSnapshot: {
      type: Schema.Types.Mixed,
      required: [true, 'formSnapshot is required'],
    },
    workflowSnapshot: {
      type: Schema.Types.Mixed,
      required: [true, 'workflowSnapshot is required'],
    },
    formData: {
      type: Schema.Types.Mixed,
      default: {},
    },
    amount: {
      type: Number,
      default: 0,
      min: [0, 'amount cannot be negative'],
    },
    approvedAmount: {
      type: Number,
      default: 0,
      min: [0, 'approvedAmount cannot be negative'],
    },
    status: {
      type: String,
      enum: [
        'DRAFT',
        'SUBMITTED',
        'UNDER_REVIEW',
        'AWAITING_INFORMATION',
        'APPROVED',
        'REJECTED',
        'CANCELLED',
      ] as TClaimStatus[],
      default: 'DRAFT',
      index: true,
    },
    currentStageId: String,
    assignedReviewerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    submittedAt: Date,
    completedAt: Date,
    dueAt: Date,
    history: {
      type: [ClaimHistorySchema],
      default: [],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

ClaimSchema.index({ organizationId: 1, status: 1, createdAt: -1 });

ClaimSchema.index({
  organizationId: 1,
  productId: 1,
  status: 1,
});

export const ClaimModel = model<ClaimDocument>('Claim', ClaimSchema);
