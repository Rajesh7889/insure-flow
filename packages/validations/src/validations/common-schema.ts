import { z } from 'zod';

export const objectIdStringSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, 'Invalid ID');

export const mongoIdSchema = objectIdStringSchema;

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const sortDirectionSchema = z.enum(['asc', 'desc']);

export const dateRangeSchema = z
  .object({
    fromDate: z.coerce.date().optional(),
    toDate: z.coerce.date().optional(),
  })
  .refine(
    (data) =>
      !data.fromDate ||
      !data.toDate ||
      data.fromDate <= data.toDate,
    {
      message: 'fromDate must be before or equal to toDate',
      path: ['fromDate'],
    },
  );