import { z } from 'zod';
import { objectIdStringSchema } from './common-schema.js';
import { CLAIM_STATUSES, INSURANCE_TYPES } from '../constants/index.js';

export const createClaimSchema = z.object({
  productId: objectIdStringSchema,
  formVersionId: objectIdStringSchema,
  formData: z.record(z.string(), z.unknown()),
});

export const submitClaimSchema = z.object({
  claimId: objectIdStringSchema,
  formData: z.record(z.string(), z.unknown()),
});

export const claimActionSchema = z.object({
  claimId: objectIdStringSchema,
  action: z.enum(['SUBMIT', 'APPROVE', 'REJECT', 'REQUEST_INFORMATION', 'FORWARD']),
  comment: z.string().trim().max(2000).optional(),
  requestedInformation: z.string().trim().max(2000).optional(),
  nextStageId: objectIdStringSchema.optional(),
});

export const claimFilterSchema = z.object({
  search: z.string().trim().max(100).optional(),
  status: z.enum(CLAIM_STATUSES).optional(),
  insuranceType: z.enum(INSURANCE_TYPES).optional(),
  productId: objectIdStringSchema.optional(),
  fromDate: z.coerce.date().optional(),
  toDate: z.coerce.date().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  sortBy: z
    .enum(['createdAt', 'updatedAt', 'amount', 'status'])
    .default('createdAt'),
  sortDirection: z.enum(['asc', 'desc']).default('desc'),
});

export type TCreateClaimInput = z.infer<typeof createClaimSchema>;
export type TSubmitClaimInput = z.infer<typeof submitClaimSchema>;
export type TClaimActionInput = z.infer<typeof claimActionSchema>;
export type TClaimFilter = z.infer<typeof claimFilterSchema>;