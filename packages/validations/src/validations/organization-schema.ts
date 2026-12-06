import { z } from 'zod';

export const createOrganizationSchema = z.object({
  name: z.string().trim().min(2).max(100),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be URL-friendly')
    .min(2)
    .max(80),
  status: z.enum(['ACTIVE', 'INACTIVE']).default('ACTIVE'),
});

export const updateOrganizationSchema = createOrganizationSchema
  .partial()
  .omit({ slug: true });

export type TCreateOrganizationInput = z.infer<typeof createOrganizationSchema>;
export type TUpdateOrganizationInput = z.infer<typeof updateOrganizationSchema>;