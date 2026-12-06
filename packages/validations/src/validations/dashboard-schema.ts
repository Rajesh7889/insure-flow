import { z } from 'zod';
import { objectIdStringSchema } from './common-schema.js';
import { CLAIM_STATUSES, INSURANCE_TYPES } from '../constants/index.js';

export const dashboardFilterSchema = z.object({
  fromDate: z.coerce.date().optional(),
  toDate: z.coerce.date().optional(),
  productId: objectIdStringSchema.optional(),
  insuranceType: z.enum(INSURANCE_TYPES).optional(),
  status: z.enum(CLAIM_STATUSES).optional(),
});

export type TDashboardFilter = z.infer<typeof dashboardFilterSchema>;
