import { z } from 'zod';
import { INSURANCE_TYPES } from '../constants/index.js';

const coverageLimitSchema = z.object({
  label: z.string().trim().min(1).max(100),
  amount: z.number().nonnegative(),
  currency: z.string().length(3).default('INR'),
});

const eligibilityRuleSchema = z.object({
  field: z.string().trim().min(1).max(100),
  operator: z.enum(['EQUALS', 'NOT_EQUALS', 'GREATER_THAN', 'LESS_THAN', 'IN', 'NOT_IN']),
  value: z.union([z.string(), z.number(), z.boolean(), z.array(z.union([z.string(), z.number()]))]),
});

export const createInsuranceProductSchema = z.object({
  name: z.string().trim().min(2).max(120),
  type: z.enum(INSURANCE_TYPES),
  description: z.string().trim().max(2000).optional(),
  eligibilityRules: z.array(eligibilityRuleSchema).default([]),
  coverageLimits: z.array(coverageLimitSchema).default([]),
  requiredDocumentTypes: z.array(z.string().trim().min(1).max(100)).default([]),
  isActive: z.boolean().default(true),
});

export const updateInsuranceProductSchema = createInsuranceProductSchema.partial();

export const insuranceProductParamsSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid product ID'),
});

export const insuranceProductFilterSchema = z.object({
  search: z.string().trim().max(100).optional(),
  type: z.enum(INSURANCE_TYPES).optional(),
  isActive: z.enum(['true', 'false']).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  sortBy: z.enum(['name', 'createdAt', 'updatedAt']).default('createdAt'),
  sortDirection: z.enum(['asc', 'desc']).default('desc'),
});

export type TCreateInsuranceProductInput = z.infer<typeof createInsuranceProductSchema>;

export type TUpdateInsuranceProductInput = z.infer<typeof updateInsuranceProductSchema>;

export type TInsuranceProductFilter = z.infer<typeof insuranceProductFilterSchema>;
