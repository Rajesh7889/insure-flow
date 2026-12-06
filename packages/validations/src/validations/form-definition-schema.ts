import { z } from 'zod';
import type { TFormConditionalLogic, TFormDefinition, TFormField } from '../types/form.types.js';

export const formFieldOptionSchema = z.object({
  label: z.string().trim().min(1).max(100),
  value: z.string().trim().min(1).max(100),
});

export const formValidationRuleSchema = z.object({
  type: z.enum(['REQUIRED', 'MIN', 'MAX', 'MIN_LENGTH', 'MAX_LENGTH', 'PATTERN']),
  value: z.union([z.string(), z.number()]).optional(),
  message: z.string().trim().max(200).optional(),
});

export const formVisibilityRuleSchema = z.object({
  fieldId: z.string().trim().min(1).max(100),
  operator: z.enum(['EQUALS', 'NOT_EQUALS', 'GREATER_THAN', 'LESS_THAN', 'IN', 'NOT_IN']),
  value: z.union([z.string(), z.number(), z.boolean(), z.array(z.union([z.string(), z.number()]))]),
});

export const formCalculatedFieldSchema = z.object({
  fieldId: z.string().trim().min(1).max(100),
  formula: z.string().trim().min(1).max(500),
  dependencies: z.array(z.string().trim().min(1).max(100)).min(1).max(20),
});

export const formFieldSchema: z.ZodType<TFormField> = z.lazy(() =>
  z.object({
    id: z.string().trim().min(1).max(100),
    label: z.string().trim().min(1).max(200),
    type: z.enum([
      'TEXT',
      'NUMBER',
      'DATE',
      'DROPDOWN',
      'CHECKBOX',
      'RADIO',
      'FILE_UPLOAD',
      'REPEATABLE_GROUP',
    ]),
    required: z.boolean().default(false),
    placeholder: z.string().trim().max(200).optional(),
    helpText: z.string().trim().max(500).optional(),
    options: z.array(formFieldOptionSchema).default([]),
    validations: z.array(formValidationRuleSchema).default([]),
    visibilityRules: z.array(formVisibilityRuleSchema).default([]),
    calculatedField: formCalculatedFieldSchema.optional(),
    repeatable: z.boolean().default(false),
    maxRepeats: z.number().int().min(1).max(50).optional(),
    childFields: z.array(formFieldSchema).default([]),
  }),
);

export const formDefinitionSchema = z.object({
  fields: z.array(formFieldSchema).min(1).max(200),
  conditionalLogic: z
    .array(
      z.object({
        fieldId: z.string().trim().min(1).max(100),
        visibilityRules: z.array(formVisibilityRuleSchema).min(1).max(20),
      }),
    )
    .max(100)
    .default([]),
});

export const createFormDefinitionSchema = z
  .object({
    insuranceProductId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid insurance product ID'),
    name: z.string().trim().min(2).max(120),
    description: z.string().trim().max(2000).optional(),
    definition: formDefinitionSchema,
  })
  .superRefine((value, context) => {
    validateFormDefinition(value.definition, context);
  });

export const updateFormDefinitionSchema = z
  .object({
    name: z.string().trim().min(2).max(120).optional(),
    description: z.string().trim().max(2000).optional(),
    definition: formDefinitionSchema.optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: 'At least one field must be provided',
  })
  .superRefine((value, context) => {
    if (value.definition) {
      validateFormDefinition(value.definition, context);
    }
  });

export const formDefinitionParamsSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid form definition ID'),
});

export const formDefinitionFilterSchema = z.object({
  insuranceProductId: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid insurance product ID')
    .optional(),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  sortBy: z.enum(['name', 'version', 'createdAt', 'updatedAt']).default('createdAt'),
  sortDirection: z.enum(['asc', 'desc']).default('desc'),
});

function collectFieldIds(fields: TFormField[], collectedIds: Set<string> = new Set()): Set<string> {
  for (const field of fields) {
    collectedIds.add(field.id);
    collectFieldIds(field.childFields ?? [], collectedIds);
  }

  return collectedIds;
}

function validateFormDefinition(definition: TFormDefinition, context: z.RefinementCtx): void {
  const fieldIds = collectFieldIds(definition.fields);

  if (fieldIds.size !== definition.fields.length) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['definition', 'fields'],
      message: 'Duplicate field IDs are not allowed',
    });
  }

  validateVisibilityRules(definition.fields, fieldIds, context);
  validateCalculatedFields(definition.fields, fieldIds, context);
  validateConditionalLogic(definition.conditionalLogic ?? [], fieldIds, context);
}

function validateVisibilityRules(
  fields: TFormField[],
  fieldIds: Set<string>,
  context: z.RefinementCtx,
): void {
  fields.forEach((field, fieldIndex) => {
    field.visibilityRules?.forEach((rule, ruleIndex) => {
      if (!fieldIds.has(rule.fieldId)) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['definition', 'fields', fieldIndex, 'visibilityRules', ruleIndex, 'fieldId'],
          message: `Field "${rule.fieldId}" does not exist`,
        });
      }
    });

    validateVisibilityRules(field.childFields ?? [], fieldIds, context);
  });
}

function validateCalculatedFields(
  fields: TFormField[],
  fieldIds: Set<string>,
  context: z.RefinementCtx,
): void {
  const dependencyGraph = new Map<string, string[]>();

  fields.forEach((field, fieldIndex) => {
    if (field.calculatedField) {
      dependencyGraph.set(field.id, field.calculatedField.dependencies);

      field.calculatedField.dependencies.forEach((dependency, dependencyIndex) => {
        if (!fieldIds.has(dependency)) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            path: [
              'definition',
              'fields',
              fieldIndex,
              'calculatedField',
              'dependencies',
              dependencyIndex,
            ],
            message: `Field "${dependency}" does not exist`,
          });
        }
      });
    }

    validateCalculatedFields(field.childFields ?? [], fieldIds, context);
  });

  const visiting = new Set<string>();
  const visited = new Set<string>();

  function hasCycle(fieldId: string): boolean {
    if (visiting.has(fieldId)) {
      return true;
    }

    if (visited.has(fieldId)) {
      return false;
    }

    visiting.add(fieldId);

    for (const dependency of dependencyGraph.get(fieldId) ?? []) {
      if (fieldIds.has(dependency) && hasCycle(dependency)) {
        return true;
      }
    }

    visiting.delete(fieldId);
    visited.add(fieldId);

    return false;
  }

  for (const fieldId of dependencyGraph.keys()) {
    if (hasCycle(fieldId)) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['definition', 'fields'],
        message: `Circular dependency detected for calculated field "${fieldId}"`,
      });
      return;
    }
  }
}

function validateConditionalLogic(
  conditionalLogic: TFormConditionalLogic[],
  fieldIds: Set<string>,
  context: z.RefinementCtx,
): void {
  conditionalLogic.forEach((logic, logicIndex) => {
    if (!fieldIds.has(logic.fieldId)) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['definition', 'conditionalLogic', logicIndex, 'fieldId'],
        message: `Field "${logic.fieldId}" does not exist`,
      });
    }

    logic.visibilityRules.forEach((rule, ruleIndex) => {
      if (!fieldIds.has(rule.fieldId)) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: [
            'definition',
            'conditionalLogic',
            logicIndex,
            'visibilityRules',
            ruleIndex,
            'fieldId',
          ],
          message: `Field "${rule.fieldId}" does not exist`,
        });
      }
    });
  });
}

export type TFormOption = z.infer<typeof formFieldOptionSchema>;
export type TFormValidationRule = z.infer<typeof formValidationRuleSchema>;
export type TFormVisibilityRule = z.infer<typeof formVisibilityRuleSchema>;
export type TFormCalculatedField = z.infer<typeof formCalculatedFieldSchema>;
export type TCreateFormDefinitionInput = z.infer<typeof createFormDefinitionSchema>;
export type TUpdateFormDefinitionInput = z.infer<typeof updateFormDefinitionSchema>;
export type TFormDefinitionFilter = z.infer<typeof formDefinitionFilterSchema>;
