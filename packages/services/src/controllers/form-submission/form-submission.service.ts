import type {
  TFormDefinition,
  TFormField,
  TFormValidationRule,
  TFormVisibilityRule,
} from '@org/validations';

export type TFieldError = {
  fieldId: string;
  message: string;
};

export type TValidationResult = {
  isValid: boolean;
  errors: TFieldError[];
};

export class FormSubmissionService {
  validateSubmission(
    definition: TFormDefinition,
    submittedData: Record<string, unknown>,
  ): TValidationResult {
    const errors: TFieldError[] = [];

    const allFields = this.collectFields(definition.definition.fields);
    const fieldMap = new Map<string, TFormField>(allFields.map((field) => [field.id, field]));

    const calculatedValues = this.calculateFields(allFields, submittedData, errors);

    const effectiveData = {
      ...submittedData,
      ...calculatedValues,
    };

    for (const field of allFields) {
      const isVisible = this.isFieldVisible(field, effectiveData, fieldMap);

      if (!isVisible) {
        continue;
      }

      const value = effectiveData[field.id];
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
      this.validateRules(field, value, errors);
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  private collectFields(fields: TFormField[]): TFormField[] {
    const collected: TFormField[] = [];

    for (const field of fields) {
      collected.push(field);

      if (field.childFields?.length) {
        collected.push(...this.collectFields(field.childFields));
      }
    }

    return collected;
  }

  private isFieldVisible(
    field: TFormField,
    data: Record<string, unknown>,
    fieldMap: Map<string, TFormField>,
  ): boolean {
    if (!field.visibilityRules?.length) {
      return true;
    }

    return field.visibilityRules.every((rule) => this.evaluateVisibilityRule(rule, data, fieldMap));
  }

  private evaluateVisibilityRule(
    rule: TFormVisibilityRule,
    data: Record<string, unknown>,
    fieldMap: Map<string, TFormField>,
  ): boolean {
    const dependentField = fieldMap.get(rule.fieldId);

    if (!dependentField) {
      return false;
    }

    const actualValue = data[rule.fieldId];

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

  private calculateFields(
    fields: TFormField[],
    submittedData: Record<string, unknown>,
    errors: TFieldError[],
  ): Record<string, unknown> {
    const calculatedValues: Record<string, unknown> = {};
    const calculatedFields = fields.filter((field) => field.calculatedField);

    const dependencyGraph = new Map<string, string[]>();

    for (const field of calculatedFields) {
      dependencyGraph.set(field.id, field.calculatedField!.dependencies);
    }

    const visiting = new Set<string>();
    const visited = new Set<string>();

    const resolveField = (fieldId: string): number | undefined => {
      if (calculatedValues[fieldId] !== undefined) {
        return Number(calculatedValues[fieldId]);
      }

      const submittedValue = submittedData[fieldId];

      if (submittedValue !== undefined && submittedValue !== null) {
        return Number(submittedValue);
      }

      const calculatedField = calculatedFields.find((field) => field.id === fieldId);

      if (!calculatedField?.calculatedField) {
        return undefined;
      }

      if (visiting.has(fieldId)) {
        errors.push({
          fieldId,
          message: 'Circular calculated field dependency detected',
        });

        return undefined;
      }

      if (visited.has(fieldId)) {
        return undefined;
      }

      visiting.add(fieldId);

      const dependencies = calculatedField.calculatedField.dependencies;

      const resolvedDependencies: number[] = [];

      for (const dependency of dependencies) {
        const value = resolveField(dependency);

        if (value === undefined || Number.isNaN(value)) {
          visiting.delete(fieldId);
          visited.add(fieldId);

          return undefined;
        }

        resolvedDependencies.push(value);
      }

      visiting.delete(fieldId);
      visited.add(fieldId);

      const result = this.evaluateFormula(
        calculatedField.calculatedField.formula,
        resolvedDependencies,
      );

      if (result !== undefined) {
        calculatedValues[fieldId] = result;
      }

      return result;
    };

    for (const field of calculatedFields) {
      resolveField(field.id);
    }

    return calculatedValues;
  }

  private evaluateFormula(formula: string, dependencies: number[]): number | undefined {
    const normalizedFormula = formula.trim();

    if (!/^[0-9+\-*/().\s]+$/.test(normalizedFormula)) {
      return undefined;
    }

    const placeholders = normalizedFormula.match(/\d+/g);

    if (!placeholders) {
      return undefined;
    }

    let expression = normalizedFormula;

    dependencies.forEach((value, index) => {
      expression = expression.replace(new RegExp(`\\b${index + 1}\\b`, 'g'), String(value));
    });

    if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
      return undefined;
    }

    try {
      const result = Function(`"use strict"; return (${expression});`)();

      if (typeof result !== 'number' || !Number.isFinite(result)) {
        return undefined;
      }

      return result;
    } catch {
      return undefined;
    }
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

  private validateFieldType(field: TFormField, value: unknown, errors: TFieldError[]): void {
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

  private validateRules(field: TFormField, value: unknown, errors: TFieldError[]): void {
    for (const rule of field.validations ?? []) {
      this.validateRule(field, rule, value, errors);
    }
  }

  private validateRule(
    field: TFormField,
    rule: TFormValidationRule,
    value: unknown,
    errors: TFieldError[],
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
