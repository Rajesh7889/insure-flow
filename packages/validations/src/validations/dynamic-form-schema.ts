import { z } from 'zod';
import { FORM_FIELD_TYPES } from '../constants/index.js';
import { objectIdStringSchema } from './common-schema.js';

const baseFieldSchema = z.object({
  id: z.string().trim().min(1).max(50),
  label: z.string().trim().min(1).max(200),
  type: z.enum(FORM_FIELD_TYPES),
  required: z.boolean().default(false),
  placeholder: z.string().trim().max(200).optional(),
  helpText: z.string().trim().max(500).optional(),
  options: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(100),
        value: z.string().trim().min(1).max(100),
      }),
    )
    .optional(),
  validation: z
    .object({
      minLength: z.number().int().nonnegative().optional(),
      maxLength: z.number().int().nonnegative().optional(),
      min: z.number().optional(),
      max: z.number().optional(),
      pattern: z.string().max(200).optional(),
      message: z.string().max(200).optional(),
    })
    .optional(),
  visibleWhen: z
    .array(
      z.object({
        fieldId: z.string().trim().min(1).max(50),
        operator: z.enum([
          'EQUALS',
          'NOT_EQUALS',
          'GREATER_THAN',
          'LESS_THAN',
          'IN',
          'IS_EMPTY',
          'IS_NOT_EMPTY',
        ]),
        value: z.union([z.string(), z.number(), z.boolean()]).optional(),
      }),
    )
    .default([]),
});

const formFieldSchema: z.ZodType<any> = baseFieldSchema.extend({
  fields: z.array(z.lazy(() => formFieldSchema)).optional(),
});

export const calculatedFieldSchema = z.object({
  id: z.string().trim().min(1).max(50),
  label: z.string().trim().min(1).max(200),
  expression: z.string().trim().min(1).max(500),
  dependsOnFieldIds: z.array(z.string().trim().min(1).max(50)).min(1),
});

// export const createFormDefinitionSchema = z.object({
//   productId: objectIdStringSchema,
//   name: z.string().trim().min(2).max(120),
//   description: z.string().trim().max(1000).optional(),
//   fields: z.array(formFieldSchema).min(1, 'At least one field is required'),
//   calculatedFields: z.array(calculatedFieldSchema).default([]),
// });

export const publishFormVersionSchema = z.object({
  formDefinitionId: objectIdStringSchema,
});

// export type TCreateFormDefinitionInput = z.infer<typeof createFormDefinitionSchema>;
