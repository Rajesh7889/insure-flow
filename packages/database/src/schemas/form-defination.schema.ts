import { Schema, model, type Document, type Types } from 'mongoose';
import type {
  TFormCalculatedField,
  TFormDefinition,
  TFormDefinitionConfig,
  TFormOption,
  TFormValidationRule,
  TFormVisibilityRule,
  TFormField,
} from '@org/validations';

export interface FormDefinitionDocument extends Document, Omit<TFormDefinition, '_id'> {
  organizationId: Types.ObjectId;
  productId: Types.ObjectId;
  publishedBy?: Types.ObjectId;
  createdBy: Types.ObjectId;
}

const FormFieldOptionSchema = new Schema<TFormOption>(
  {
    label: {
      type: String,
      required: [true, 'option label is required'],
      trim: true,
    },
    value: {
      type: String,
      required: [true, 'option value is required'],
      trim: true,
    },
  },
  {
    _id: false,
  },
);

const FormValidationRuleSchema = new Schema<TFormValidationRule>(
  {
    type: {
      type: String,
      enum: ['REQUIRED', 'MIN', 'MAX', 'MIN_LENGTH', 'MAX_LENGTH', 'PATTERN'],
      required: [true, 'validation type is required'],
    },
    value: {
      type: Schema.Types.Mixed,
    },
    message: {
      type: String,
      trim: true,
    },
  },
  {
    _id: false,
  },
);

const FormVisibilityRuleSchema = new Schema<TFormVisibilityRule>(
  {
    fieldId: {
      type: String,
      required: [true, 'visibility rule fieldId is required'],
      trim: true,
    },
    operator: {
      type: String,
      enum: ['EQUALS', 'NOT_EQUALS', 'GREATER_THAN', 'LESS_THAN', 'IN', 'NOT_IN'],
      required: [true, 'visibility operator is required'],
    },
    value: {
      type: Schema.Types.Mixed,
      required: [true, 'visibility value is required'],
    },
  },
  {
    _id: false,
  },
);

const FormCalculatedFieldSchema = new Schema<TFormCalculatedField>(
  {
    fieldId: {
      type: String,
      required: [true, 'calculated fieldId is required'],
      trim: true,
    },
    formula: {
      type: String,
      required: [true, 'calculated formula is required'],
      trim: true,
    },
    dependencies: {
      type: [String],
      required: [true, 'calculated dependencies are required'],
    },
  },
  {
    _id: false,
  },
);

const FormFieldSchema = new Schema<TFormField>(
  {
    id: {
      type: String,
      required: [true, 'field id is required'],
      trim: true,
    },
    label: {
      type: String,
      required: [true, 'field label is required'],
      trim: true,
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
      ],
      required: [true, 'field type is required'],
    },
    required: {
      type: Boolean,
      default: false,
    },
    placeholder: {
      type: String,
      trim: true,
    },
    helpText: {
      type: String,
      trim: true,
    },
    options: {
      type: [FormFieldOptionSchema],
      default: [],
    },
    validations: {
      type: [FormValidationRuleSchema],
      default: [],
    },
    visibilityRules: {
      type: [FormVisibilityRuleSchema],
      default: [],
    },
    calculatedField: {
      type: FormCalculatedFieldSchema,
    },
    repeatable: {
      type: Boolean,
      default: false,
    },
    maxRepeats: {
      type: Number,
      min: 1,
      max: 50,
    },
    childFields: {
      type: [Schema.Types.Mixed],
      default: [],
    },
  },
  {
    _id: false,
  },
);

const FormDefinitionConfigSchema = new Schema<TFormDefinitionConfig>(
  {
    fields: {
      type: [FormFieldSchema],
      required: [true, 'form fields are required'],
    },
    conditionalLogic: {
      type: [Schema.Types.Mixed] as any,
      default: [],
    },
  },
  {
    _id: false,
  },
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
      required: [true, 'form name is required'],
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    version: {
      type: Number,
      required: [true, 'form version is required'],
      default: 1,
    },
    status: {
      type: String,
      enum: ['DRAFT', 'PUBLISHED', 'ARCHIVED'],
      default: 'DRAFT',
      index: true,
    },
    definition: {
      type: FormDefinitionConfigSchema,
      required: [true, 'form definition is required'],
    },
    publishedAt: {
      type: Date,
    },
    publishedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'createdBy is required'],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

FormDefinitionSchema.index(
  {
    organizationId: 1,
    productId: 1,
    version: 1,
  },
  {
    unique: true,
  },
);

FormDefinitionSchema.index({
  organizationId: 1,
  productId: 1,
  status: 1,
  version: -1,
});

export const FormDefinitionModel = model<FormDefinitionDocument>(
  'FormDefinition',
  FormDefinitionSchema,
);
