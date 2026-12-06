import { Types } from 'mongoose';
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

export type TFormVersionStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

export type TFormOption = {
  label: string;
  value: string;
};

export type TFormValidation = {
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: string;
  message?: string;
};

export type TFormVisibilityRule = {
  fieldId: string;
  operator:
    'EQUALS' | 'NOT_EQUALS' | 'GREATER_THAN' | 'LESS_THAN' | 'IN' | 'IS_EMPTY' | 'IS_NOT_EMPTY';
  value?: string | number | boolean;
};

export type TFormField = {
  id: string;
  label: string;
  type: TFormFieldType;
  required: boolean;
  placeholder?: string;
  helpText?: string;
  options?: TFormOption[];
  validation?: TFormValidation;
  visibleWhen: TFormVisibilityRule[];
  fields?: TFormField[];
};

export type TCalculatedField = {
  id: string;
  label: string;
  expression: Record<string, unknown>;
  dependsOnFieldIds: string[];
};

export type TFormDefinition = TBaseEntity & {
  organizationId: string | Types.ObjectId;
  productId: string | Types.ObjectId;
  name: string;
  description?: string;
  version: number;
  status: TFormVersionStatus;
  fields: TFormField[];
  calculatedFields: TCalculatedField[];
  publishedAt?: Date;
  archivedAt?: Date;
};
