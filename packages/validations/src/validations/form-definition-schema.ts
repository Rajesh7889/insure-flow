import { z } from 'zod';

const fieldOptionSchema = z.object({
  label: z.string().trim().min(1).max(100),
  value: z.string().trim().min(1).max(100),
});

const validationRuleSchema = z.object({
  type: z.enum(['REQUIRED', 'MIN', 'MAX', 'MIN_LENGTH', 'MAX_LENGTH', 'PATTERN']),
  value: z.union([z.string(), z.number()]).optional(),
  message: z.string().trim().max(200).optional(),
});

const visibilityRuleSchema = z.object({
  fieldId: z.string().trim().min(1).max(100),
  operator: z.enum(['EQUALS', 'NOT_EQUALS', 'IN', 'NOT_IN']),
  value: z.union([z.string(), z.number(), z.boolean(), z.array(z.union([z.string(), z.number()]))]),
});

const calculatedFieldSchema = z.object({
  fieldId: z.string().trim().min(1).max(100),
  formula: z.string().trim().min(1).max(500),
  dependencies: z.array(z.string().trim().min(1).max(100)).min(1),
});

const formFieldSchema: z.ZodType<any> = z.lazy(() =>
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
    options: z.array(fieldOptionSchema).default([]),
    validations: z.array(validationRuleSchema).default([]),
    visibilityRules: z.array(visibilityRuleSchema).default([]),
    calculatedField: calculatedFieldSchema.optional(),
    repeatable: z.boolean().default(false),
    maxRepeats: z.number().int().min(1).max(50).optional(),
    childFields: z.array(formFieldSchema).default([]),
  }),
);

export const createFormDefinitionSchema = z.object({
  insuranceProductId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid insurance product ID'),
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().max(2000).optional(),
  definition: z.object({
    fields: z.array(formFieldSchema).min(1),
    conditionalLogic: z
      .array(
        z.object({
          fieldId: z.string().trim().min(1).max(100),
          visibilityRules: z.array(visibilityRuleSchema).min(1),
        }),
      )
      .default([]),
  }),
});

export const updateFormDefinitionSchema = createFormDefinitionSchema
  .omit({
    insuranceProductId: true,
  })
  .partial();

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

export type TCreateFormDefinitionInput = z.infer<typeof createFormDefinitionSchema>;

export type TUpdateFormDefinitionInput = z.infer<typeof updateFormDefinitionSchema>;

export type TFormDefinitionFilter = z.infer<typeof formDefinitionFilterSchema>;
