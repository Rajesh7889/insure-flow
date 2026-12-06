import { Schema, model, Document } from 'mongoose';
import type { TFormDefinition, TFormFieldType, TFormVersionStatus } from '@org/validations';

export interface FormDefinitionDocument extends Document, Omit<TFormDefinition, '_id'> {}

const FormOptionSchema = new Schema(
  {
    label: {
      type: String,
      required: [true, 'option label is required'],
    },
    value: {
      type: String,
      required: [true, 'option value is required'],
    },
  },
  { _id: false },
);

const FormValidationSchema = new Schema(
  {
    minLength: Number,
    maxLength: Number,
    min: Number,
    max: Number,
    pattern: String,
    message: String,
  },
  { _id: false },
);

const FormVisibilityRuleSchema = new Schema(
  {
    fieldId: {
      type: String,
      required: [true, 'visibility fieldId is required'],
    },
    operator: {
      type: String,
      enum: ['EQUALS', 'NOT_EQUALS', 'GREATER_THAN', 'LESS_THAN', 'IN', 'IS_EMPTY', 'IS_NOT_EMPTY'],
      required: [true, 'visibility operator is required'],
    },
    value: Schema.Types.Mixed,
  },
  { _id: false },
);

const FormFieldSchema = new Schema(
  {
    id: {
      type: String,
      required: [true, 'field id is required'],
    },
    label: {
      type: String,
      required: [true, 'field label is required'],
    },
    type: {
      type: String,
      enum: [
        'TEXT',
        'NUMBER',
        'DATE',
        'DROPDOWN',
        'CHECKBOX',
        'RADIO',
        'FILE_UPLOAD',
        'REPEATABLE_GROUP',
      ] as TFormFieldType[],
      required: [true, 'field type is required'],
    },
    required: {
      type: Boolean,
      default: false,
    },
    placeholder: String,
    helpText: String,
    options: {
      type: [FormOptionSchema],
      default: [],
    },
    validation: FormValidationSchema,
    visibleWhen: {
      type: [FormVisibilityRuleSchema],
      default: [],
    },
    fields: {
      type: [Schema.Types.Mixed],
      default: [],
    },
  },
  { _id: false },
);

const CalculatedFieldSchema = new Schema(
  {
    id: {
      type: String,
      required: [true, 'calculated field id is required'],
    },
    label: {
      type: String,
      required: [true, 'calculated field label is required'],
    },
    expression: {
      type: Schema.Types.Mixed,
      required: [true, 'calculated field expression is required'],
    },
    dependsOnFieldIds: {
      type: [String],
      required: [true, 'calculated field dependencies are required'],
    },
  },
  { _id: false },
);

const FormDefinitionSchema = new Schema<FormDefinitionDocument>(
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
      enum: ['DRAFT', 'PUBLISHED', 'ARCHIVED'] as TFormVersionStatus[],
      default: 'DRAFT',
      index: true,
    },
    fields: {
      type: [FormFieldSchema],
      required: [true, 'form fields are required'],
    },
    calculatedFields: {
      type: [CalculatedFieldSchema],
      default: [],
    },
    publishedAt: Date,
    archivedAt: Date,
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

FormDefinitionSchema.index({ organizationId: 1, productId: 1, version: 1 }, { unique: true });

export const FormDefinitionModel = model<FormDefinitionDocument>(
  'FormDefinition',
  FormDefinitionSchema,
);
