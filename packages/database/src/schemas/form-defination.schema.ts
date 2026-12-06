import { Schema, model, type Document, type Types } from 'mongoose';
import type {
  TFormCalculatedField,
  TFormDefinition,
  TFormDefinitionBase,
  TFormOption,
  TFormValidationRule,
  TFormVisibilityRule,
  TFormField,
} from '@org/validations';

export type TFormDefinitionDocument = Document &
  Omit<
    TFormDefinitionBase,
    'organizationId' | 'insuranceProductId' | 'publishedBy' | 'createdBy'
  > & {
    organizationId: Types.ObjectId;
    insuranceProductId: Types.ObjectId;
    publishedBy?: Types.ObjectId;
    createdBy: Types.ObjectId;
  };

const formFieldOptionSchema = new Schema<TFormOption>(
  {
    label: {
      type: String,
      required: true,
      trim: true,
    },
    value: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    _id: false,
  },
);

const formValidationRuleSchema = new Schema<TFormValidationRule>(
  {
    type: {
      type: String,
      enum: ['REQUIRED', 'MIN', 'MAX', 'MIN_LENGTH', 'MAX_LENGTH', 'PATTERN'],
      required: true,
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

const formVisibilityRuleSchema = new Schema<TFormVisibilityRule>(
  {
    fieldId: {
      type: String,
      required: true,
      trim: true,
    },
    operator: {
      type: String,
      enum: ['EQUALS', 'NOT_EQUALS', 'GREATER_THAN', 'LESS_THAN', 'IN', 'NOT_IN'],
      required: true,
    },
    value: {
      type: Schema.Types.Mixed,
      required: true,
    },
  },
  {
    _id: false,
  },
);

const formCalculatedFieldSchema = new Schema<TFormCalculatedField>(
  {
    fieldId: {
      type: String,
      required: true,
      trim: true,
    },
    formula: {
      type: String,
      required: true,
      trim: true,
    },
    dependencies: {
      type: [String],
      required: true,
    },
  },
  {
    _id: false,
  },
);

const formFieldSchema = new Schema<TFormField>(
  {
    id: {
      type: String,
      required: true,
      trim: true,
    },
    label: {
      type: String,
      required: true,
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
      required: true,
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
      type: [formFieldOptionSchema],
      default: [],
    },
    validations: {
      type: [formValidationRuleSchema],
      default: [],
    },
    visibilityRules: {
      type: [formVisibilityRuleSchema],
      default: [],
    },
    calculatedField: {
      type: formCalculatedFieldSchema,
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

const formDefinitionSchema = new Schema<TFormDefinition>(
  {
    fields: {
      type: [formFieldSchema],
      required: true,
    },
    conditionalLogic: {
      type: [Schema.Types.Mixed],
      default: [],
    },
  },
  {
    _id: false,
  },
);

const formDefinitionDocumentSchema = new Schema<TFormDefinitionDocument>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: true,
      index: true,
    },
    insuranceProductId: {
      type: Schema.Types.ObjectId,
      ref: 'InsuranceProduct',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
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
      required: true,
      default: 1,
    },
    status: {
      type: String,
      enum: ['DRAFT', 'PUBLISHED', 'ARCHIVED'],
      default: 'DRAFT',
      index: true,
    },
    definition: {
      type: formDefinitionSchema,
      required: true,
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
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

formDefinitionDocumentSchema.index(
  {
    organizationId: 1,
    insuranceProductId: 1,
    version: 1,
  },
  {
    unique: true,
  },
);

export const FormDefinitionModel = model<TFormDefinitionDocument>(
  'FormDefinition',
  formDefinitionDocumentSchema,
);
