import { Schema, model, type Document, type Types } from 'mongoose';
import type { TClaim, TClaimAction, TClaimHistory, TClaimStatus } from '@org/validations';

export interface ClaimDocument extends Document, Omit<TClaim, '_id' | 'workflowVersionId'> {
  organizationId: Types.ObjectId;
  customerId: Types.ObjectId;
  productId: Types.ObjectId;
  formVersionId: Types.ObjectId;
  workflowVersionId?: Types.ObjectId;
  assignedReviewerId?: Types.ObjectId;
}

export interface ClaimHistoryDocument extends Document, Omit<TClaimHistory, '_id'> {
  actorId: Types.ObjectId;
}

const ClaimHistorySchema = new Schema<ClaimHistoryDocument>(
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
    fromStageId: {
      type: String,
      trim: true,
    },
    toStageId: {
      type: String,
      trim: true,
    },
    comment: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    metadata: {
      type: Schema.Types.Mixed,
      default: {},
    },
    occurredAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    _id: false,
  },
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
    },
    formSnapshot: {
      type: Schema.Types.Mixed,
      required: [true, 'formSnapshot is required'],
      default: {},
    },
    workflowSnapshot: {
      type: Schema.Types.Mixed,
      default: {},
    },
    formData: {
      type: Schema.Types.Mixed,
      required: [true, 'formData is required'],
      default: {},
    },
    amount: {
      type: Number,
      required: [true, 'amount is required'],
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
    currentStageId: {
      type: String,
      trim: true,
    },
    assignedReviewerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    submittedAt: {
      type: Date,
    },
    completedAt: {
      type: Date,
    },
    dueAt: {
      type: Date,
    },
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

ClaimSchema.index({
  organizationId: 1,
  status: 1,
  createdAt: -1,
});

ClaimSchema.index({
  organizationId: 1,
  productId: 1,
  status: 1,
});

ClaimSchema.index({
  organizationId: 1,
  customerId: 1,
  createdAt: -1,
});

export const ClaimModel = model<ClaimDocument>('Claim', ClaimSchema);
