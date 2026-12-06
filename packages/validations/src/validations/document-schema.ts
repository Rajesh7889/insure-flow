import { z } from 'zod';
import { objectIdStringSchema } from './common-schema.js';

export const uploadDocumentSchema = z.object({
  documentType: z.string().trim().min(2).max(100),
});

export const claimDocumentParamsSchema = z.object({
  claimId: objectIdStringSchema,
  documentId: objectIdStringSchema,
});

export const claimDocumentFilterSchema = z.object({
  verificationStatus: z.enum(['PENDING', 'VERIFIED', 'REJECTED']).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const reviewDocumentSchema = z.object({
  verificationStatus: z.enum(['VERIFIED', 'REJECTED']),
  reviewerComment: z.string().trim().max(1000).optional(),
});

export type TUploadDocumentInput = z.infer<typeof uploadDocumentSchema>;

export type TClaimDocumentFilter = z.infer<typeof claimDocumentFilterSchema>;

export type TReviewDocumentInput = z.infer<typeof reviewDocumentSchema>;
