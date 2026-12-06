import type { Types } from 'mongoose';
import type { TBaseEntity } from './common.types.js';

export type TFormFieldType =
  | 'TEXT'
  | 'NUMBER'
  | 'DATE'
  | 'DROPDOWN'
  | 'CHECKBOX'
  | 'RADIO'
  | 'FILE_UPLOAD'
  | 'REPEATABLE_GROUP';

export type TFormDefinitionStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

export type TFormValidationType =
  'REQUIRED' | 'MIN' | 'MAX' | 'MIN_LENGTH' | 'MAX_LENGTH' | 'PATTERN';

export type TFormConditionOperator =
  'EQUALS' | 'NOT_EQUALS' | 'GREATER_THAN' | 'LESS_THAN' | 'IN' | 'NOT_IN';

export type TFormOption = {
  label: string;
  value: string;
};

export type TFormValidationRule = {
  type: TFormValidationType;
  value?: string | number;
  message?: string;
};

export type TFormVisibilityRule = {
  fieldId: string;
  operator: TFormConditionOperator;
  value: string | number | boolean | Array<string | number>;
};

export type TFormCalculatedField = {
  fieldId: string;
  formula: string;
  dependencies: string[];
};

export type TFormField = {
  id: string;
  label: string;
  type: TFormFieldType;
  required: boolean;
  placeholder?: string;
  helpText?: string;
  options?: TFormOption[];
  validations?: TFormValidationRule[];
  visibilityRules?: TFormVisibilityRule[];
  calculatedField?: TFormCalculatedField;
  repeatable?: boolean;
  maxRepeats?: number;
  childFields?: TFormField[];
};

export type TFormConditionalLogic = {
  fieldId: string;
  visibilityRules: TFormVisibilityRule[];
};

export type TFormDefinitionConfig = {
  fields: TFormField[];
  conditionalLogic: TFormConditionalLogic[];
};

export type TFormDefinition = TBaseEntity & {
  organizationId: string | Types.ObjectId;
  productId: string | Types.ObjectId;
  name: string;
  description?: string;
  version: number;
  status: TFormDefinitionStatus;
  definition: TFormDefinitionConfig;
  publishedAt?: Date;
  publishedBy?: string | Types.ObjectId;
  createdBy: string | Types.ObjectId;
};

export type TFormDefinitionSnapshot = {
  formDefinitionId: string;
  version: number;
  name: string;
  definition: TFormDefinitionConfig;
};
