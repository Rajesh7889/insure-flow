import { Schema, model, Document } from 'mongoose';
import type { TWorkflowDefinition, TWorkflowVersionStatus } from '@org/validations';

export interface WorkflowDefinitionDocument extends Document, Omit<TWorkflowDefinition, '_id'> {}

const WorkflowConditionSchema = new Schema(
  {
    field: {
      type: String,
      enum: ['amount', 'insuranceType', 'formData'],
      required: [true, 'condition field is required'],
    },
    formDataFieldId: String,
    operator: {
      type: String,
      enum: [
        'EQUALS',
        'NOT_EQUALS',
        'GREATER_THAN',
        'LESS_THAN',
        'GREATER_THAN_OR_EQUAL',
        'LESS_THAN_OR_EQUAL',
        'IN',
      ],
      required: [true, 'condition operator is required'],
    },
    value: {
      type: Schema.Types.Mixed,
      required: [true, 'condition value is required'],
    },
  },
  { _id: false },
);

const WorkflowStageSchema = new Schema(
  {
    id: {
      type: String,
      required: [true, 'stage id is required'],
    },
    name: {
      type: String,
      required: [true, 'stage name is required'],
    },
    assignedRole: {
      type: String,
      enum: ['SUPER_ADMIN', 'ORGANIZATION_ADMIN', 'CLAIMS_OFFICER', 'REVIEWER', 'CUSTOMER'],
      required: [true, 'assigned role is required'],
    },
    isFinalApproval: {
      type: Boolean,
      default: false,
    },
    rejectionEndsWorkflow: {
      type: Boolean,
      default: true,
    },
    escalationHours: Number,
    onApproveNextStageId: String,
    onRejectStatus: {
      type: String,
      enum: ['REJECTED', 'AWAITING_INFORMATION'],
    },
    conditions: {
      type: [WorkflowConditionSchema],
      default: [],
    },
  },
  { _id: false },
);

const WorkflowDefinitionSchema = new Schema<WorkflowDefinitionDocument>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'organizationId is required'],
      index: true,
    },
    productId: {
      type: Schema.Types.ObjectId,
      ref: 'InsuranceProduct',
      required: [true, 'productId is required'],
      index: true,
    },
    name: {
      type: String,
      required: [true, 'name is required'],
      trim: true,
    },
    description: String,
    version: {
      type: Number,
      required: [true, 'version is required'],
      default: 1,
    },
    status: {
      type: String,
      enum: ['DRAFT', 'PUBLISHED', 'ARCHIVED'] as TWorkflowVersionStatus[],
      default: 'DRAFT',
      index: true,
    },
    stages: {
      type: [WorkflowStageSchema],
      required: [true, 'workflow stages are required'],
    },
    publishedAt: Date,
    archivedAt: Date,
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'createdBy is required'],
    },
    publishedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

WorkflowDefinitionSchema.index({ organizationId: 1, productId: 1, version: 1 }, { unique: true });

export const WorkflowDefinitionModel = model<WorkflowDefinitionDocument>(
  'WorkflowDefinition',
  WorkflowDefinitionSchema,
);
