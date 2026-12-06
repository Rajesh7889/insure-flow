export type TFormFieldType =
  | 'TEXT'
  | 'NUMBER'
  | 'DATE'
  | 'DROPDOWN'
  | 'CHECKBOX'
  | 'RADIO'
  | 'FILE_UPLOAD'
  | 'REPEATABLE_GROUP';

export type TFormStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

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

export type TFormDefinition = {
  fields: TFormField[];
  conditionalLogic?: TFormConditionalLogic[];
};

export type TFormConditionalLogic = {
  fieldId: string;
  visibilityRules: TFormVisibilityRule[];
};

export type TFormDefinitionBase = {
  organizationId: string;
  insuranceProductId: string;
  name: string;
  description?: string;
  version: number;
  status: TFormStatus;
  definition: TFormDefinition;
  publishedAt?: Date;
  publishedBy?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
};

export type TCreateFormDefinition = Omit<
  TFormDefinitionBase,
  | 'organizationId'
  | 'version'
  | 'status'
  | 'publishedAt'
  | 'publishedBy'
  | 'createdBy'
  | 'createdAt'
  | 'updatedAt'
> & {
  insuranceProductId: string;
};

export type TUpdateFormDefinition = Partial<
  Pick<TFormDefinitionBase, 'name' | 'description' | 'definition'>
>;

export type TPublishFormDefinition = {
  organizationId: string;
  formDefinitionId: string;
  publishedBy: string;
};
