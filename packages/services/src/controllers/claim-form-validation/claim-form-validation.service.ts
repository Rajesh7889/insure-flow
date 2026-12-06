import type {
  TFormDefinitionConfig,
  TFormField,
  TFormValidationRule,
  TFormVisibilityRule,
} from '@org/validations';
import { ApiError } from '../../common/api-error.js';

export type TClaimFieldError = {
  fieldId: string;
  message: string;
};

export class ClaimFormValidationService {
  validateFormData(formDefinition: TFormDefinitionConfig, formData: Record<string, unknown>): void {
    const errors: TClaimFieldError[] = [];

    const allFields = this.collectFields(formDefinition.fields);
    const fieldMap = new Map<string, TFormField>(allFields.map((field) => [field.id, field]));

    const calculatedValues = this.calculateCalculatedFields(allFields, formData, errors);

    const effectiveFormData = {
      ...formData,
      ...calculatedValues,
    };

    for (const field of allFields) {
      const isVisible = this.isFieldVisible(field, effectiveFormData, fieldMap);

      if (!isVisible) {
        continue;
      }

      const value = effectiveFormData[field.id];
      const isEmpty = this.isEmptyValue(value);

      if (field.required && isEmpty) {
        errors.push({
          fieldId: field.id,
          message: `${field.label} is required`,
        });

        continue;
      }

      if (isEmpty) {
        continue;
      }

      this.validateFieldType(field, value, errors);
      this.validateFieldRules(field, value, errors);
    }

    if (errors.length > 0) {
      throw new ApiError(422, 'Claim form validation failed', {
        errors,
      });
    }
  }

  private collectFields(fields: TFormField[]): TFormField[] {
    const collectedFields: TFormField[] = [];

    for (const field of fields) {
      collectedFields.push(field);

      if (field.childFields?.length) {
        collectedFields.push(...this.collectFields(field.childFields));
      }
    }

    return collectedFields;
  }

  private isFieldVisible(
    field: TFormField,
    formData: Record<string, unknown>,
    fieldMap: Map<string, TFormField>,
  ): boolean {
    if (!field.visibilityRules?.length) {
      return true;
    }

    return field.visibilityRules.every((rule) =>
      this.evaluateVisibilityRule(rule, formData, fieldMap),
    );
  }

  private evaluateVisibilityRule(
    rule: TFormVisibilityRule,
    formData: Record<string, unknown>,
    fieldMap: Map<string, TFormField>,
  ): boolean {
    const dependentField = fieldMap.get(rule.fieldId);

    if (!dependentField) {
      return false;
    }

    const actualValue = formData[rule.fieldId];

    switch (rule.operator) {
      case 'EQUALS':
        return actualValue === rule.value;

      case 'NOT_EQUALS':
        return actualValue !== rule.value;

      case 'GREATER_THAN':
        return (
          typeof actualValue === 'number' &&
          typeof rule.value === 'number' &&
          actualValue > rule.value
        );

      case 'LESS_THAN':
        return (
          typeof actualValue === 'number' &&
          typeof rule.value === 'number' &&
          actualValue < rule.value
        );

      case 'IN':
        return Array.isArray(rule.value) && rule.value.includes(actualValue as string | number);

      case 'NOT_IN':
        return Array.isArray(rule.value) && !rule.value.includes(actualValue as string | number);

      default:
        return false;
    }
  }

  private calculateCalculatedFields(
    fields: TFormField[],
    formData: Record<string, unknown>,
    errors: TClaimFieldError[],
  ): Record<string, unknown> {
    const calculatedValues: Record<string, unknown> = {};

    const calculatedFields = fields.filter((field) => field.calculatedField);

    for (const field of calculatedFields) {
      const calculatedField = field.calculatedField!;

      const dependencyValues: number[] = [];

      let canCalculate = true;

      for (const dependency of calculatedField.dependencies) {
        const value = formData[dependency];

        if (typeof value !== 'number' || Number.isNaN(value)) {
          canCalculate = false;
          break;
        }

        dependencyValues.push(value);
      }

      if (!canCalculate) {
        continue;
      }

      const result = this.evaluateFormula(calculatedField.formula, dependencyValues);

      if (result === undefined) {
        errors.push({
          fieldId: field.id,
          message: `Unable to calculate ${field.label}`,
        });

        continue;
      }

      calculatedValues[field.id] = result;
    }

    return calculatedValues;
  }

  private evaluateFormula(formula: string, dependencyValues: number[]): number | undefined {
    const normalizedFormula = formula.trim();

    if (!normalizedFormula) {
      return undefined;
    }

    let expression = normalizedFormula;

    dependencyValues.forEach((value, index) => {
      expression = expression.replaceAll(`{${index}}`, String(value));
    });

    if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
      return undefined;
    }

    return this.evaluateArithmeticExpression(expression);
  }

  private evaluateArithmeticExpression(expression: string): number | undefined {
    const tokens = expression.match(/\d+(?:\.\d+)?|[+\-*/()]/g);

    if (!tokens) {
      return undefined;
    }

    let position = 0;

    const peek = (): string | undefined => tokens[position];

    const consume = (): string => tokens[position++];

    const parseExpression = (): number | undefined => {
      let value = parseTerm();

      if (value === undefined) {
        return undefined;
      }

      while (peek() === '+' || peek() === '-') {
        const operator = consume();
        const nextValue = parseTerm();

        if (nextValue === undefined) {
          return undefined;
        }

        value = operator === '+' ? value + nextValue : value - nextValue;
      }

      return value;
    };

    const parseTerm = (): number | undefined => {
      let value = parseFactor();

      if (value === undefined) {
        return undefined;
      }

      while (peek() === '*' || peek() === '/') {
        const operator = consume();
        const nextValue = parseFactor();

        if (nextValue === undefined || nextValue === 0) {
          return undefined;
        }

        value = operator === '*' ? value * nextValue : value / nextValue;
      }

      return value;
    };

    const parseFactor = (): number | undefined => {
      const token = peek();

      if (token === undefined) {
        return undefined;
      }

      if (token === '(') {
        consume();

        const value = parseExpression();

        if (value === undefined || peek() !== ')') {
          return undefined;
        }

        consume();

        return value;
      }

      if (token === '-') {
        consume();

        const value = parseFactor();

        return value === undefined ? undefined : -value;
      }

      if (/^\d+(?:\.\d+)?$/.test(token)) {
        consume();

        return Number(token);
      }

      return undefined;
    };

    const result = parseExpression();

    if (result === undefined || position !== tokens.length || !Number.isFinite(result)) {
      return undefined;
    }

    return result;
  }

  private isEmptyValue(value: unknown): boolean {
    if (value === undefined || value === null) {
      return true;
    }

    if (typeof value === 'string' && value.trim() === '') {
      return true;
    }

    if (Array.isArray(value) && value.length === 0) {
      return true;
    }

    return false;
  }

  private validateFieldType(field: TFormField, value: unknown, errors: TClaimFieldError[]): void {
    switch (field.type) {
      case 'TEXT':
      case 'DROPDOWN':
      case 'RADIO':
        if (typeof value !== 'string') {
          errors.push({
            fieldId: field.id,
            message: `${field.label} must be text`,
          });
        }

        break;

      case 'NUMBER':
        if (typeof value !== 'number' || Number.isNaN(value)) {
          errors.push({
            fieldId: field.id,
            message: `${field.label} must be a number`,
          });
        }

        break;

      case 'DATE':
        if (typeof value !== 'string' || Number.isNaN(Date.parse(value))) {
          errors.push({
            fieldId: field.id,
            message: `${field.label} must be a valid date`,
          });
        }

        break;

      case 'CHECKBOX':
        if (typeof value !== 'boolean') {
          errors.push({
            fieldId: field.id,
            message: `${field.label} must be true or false`,
          });
        }

        break;

      case 'FILE_UPLOAD':
        if (typeof value !== 'string') {
          errors.push({
            fieldId: field.id,
            message: `${field.label} must contain a document reference`,
          });
        }

        break;

      case 'REPEATABLE_GROUP':
        if (!Array.isArray(value)) {
          errors.push({
            fieldId: field.id,
            message: `${field.label} must contain repeated entries`,
          });
        }

        break;

      default:
        break;
    }
  }

  private validateFieldRules(field: TFormField, value: unknown, errors: TClaimFieldError[]): void {
    for (const rule of field.validations ?? []) {
      this.validateRule(field, rule, value, errors);
    }
  }

  private validateRule(
    field: TFormField,
    rule: TFormValidationRule,
    value: unknown,
    errors: TClaimFieldError[],
  ): void {
    const defaultMessage = `${field.label} is invalid`;

    switch (rule.type) {
      case 'MIN':
        if (typeof value === 'number' && typeof rule.value === 'number' && value < rule.value) {
          errors.push({
            fieldId: field.id,
            message: rule.message ?? defaultMessage,
          });
        }

        break;

      case 'MAX':
        if (typeof value === 'number' && typeof rule.value === 'number' && value > rule.value) {
          errors.push({
            fieldId: field.id,
            message: rule.message ?? defaultMessage,
          });
        }

        break;

      case 'MIN_LENGTH':
        if (
          typeof value === 'string' &&
          typeof rule.value === 'number' &&
          value.length < rule.value
        ) {
          errors.push({
            fieldId: field.id,
            message: rule.message ?? defaultMessage,
          });
        }

        break;

      case 'MAX_LENGTH':
        if (
          typeof value === 'string' &&
          typeof rule.value === 'number' &&
          value.length > rule.value
        ) {
          errors.push({
            fieldId: field.id,
            message: rule.message ?? defaultMessage,
          });
        }

        break;

      case 'PATTERN':
        if (typeof value === 'string' && typeof rule.value === 'string') {
          try {
            const regex = new RegExp(rule.value);

            if (!regex.test(value)) {
              errors.push({
                fieldId: field.id,
                message: rule.message ?? defaultMessage,
              });
            }
          } catch {
            errors.push({
              fieldId: field.id,
              message: 'Invalid validation pattern configured',
            });
          }
        }

        break;

      default:
        break;
    }
  }
}
