import { Schema, model, Document } from 'mongoose';
import type { TInsuranceProduct, TInsuranceType } from '@org/validations';

export interface InsuranceProductDocument extends Document, Omit<TInsuranceProduct, '_id'> {}

const CoverageLimitSchema = new Schema(
  {
    label: {
      type: String,
      required: [true, 'coverage label is required'],
      trim: true,
    },
    amount: {
      type: Number,
      required: [true, 'coverage amount is required'],
      min: [0, 'coverage amount cannot be negative'],
    },
    currency: {
      type: String,
      default: 'INR',
    },
  },
  { _id: false },
);

const EligibilityRuleSchema = new Schema(
  {
    field: {
      type: String,
      required: [true, 'eligibility field is required'],
      trim: true,
    },
    operator: {
      type: String,
      enum: ['EQUALS', 'NOT_EQUALS', 'GREATER_THAN', 'LESS_THAN', 'IN', 'NOT_IN'],
      required: [true, 'eligibility operator is required'],
    },
    value: {
      type: Schema.Types.Mixed,
      required: [true, 'eligibility value is required'],
    },
  },
  { _id: false },
);

const InsuranceProductSchema = new Schema<InsuranceProductDocument>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'organizationId is required'],
      index: true,
    },
    name: {
      type: String,
      required: [true, 'name is required'],
      trim: true,
      maxlength: 120,
    },
    type: {
      type: String,
      enum: ['VEHICLE', 'PROPERTY', 'TRAVEL', 'HEALTH', 'LIFE'] as TInsuranceType[],
      required: [true, 'insurance type is required'],
      index: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    eligibilityRules: {
      type: [EligibilityRuleSchema],
      default: [],
    },
    coverageLimits: {
      type: [CoverageLimitSchema],
      default: [],
    },
    requiredDocumentTypes: {
      type: [String],
      default: [],
    },
    activeFormVersionId: {
      type: Schema.Types.ObjectId,
      ref: 'FormDefinition',
    },
    activeWorkflowVersionId: {
      type: Schema.Types.ObjectId,
      ref: 'WorkflowDefinition',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

InsuranceProductSchema.index({ organizationId: 1, name: 1 }, { unique: true });

export const InsuranceProductModel = model<InsuranceProductDocument>(
  'InsuranceProduct',
  InsuranceProductSchema,
);
