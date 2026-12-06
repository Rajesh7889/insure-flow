import { z } from 'zod';
import { USER_ROLES } from '../constants/index.js';
import { objectIdStringSchema } from './common-schema.js';

const workflowConditionSchema = z.object({
  field: z.enum(['amount', 'insuranceType', 'formData']),
  formDataFieldId: z.string().trim().max(50).optional(),
  operator: z.enum([
    'EQUALS',
    'NOT_EQUALS',
    'GREATER_THAN',
    'LESS_THAN',
    'GREATER_THAN_OR_EQUAL',
    'LESS_THAN_OR_EQUAL',
    'IN',
  ]),
  value: z.union([z.string(), z.number(), z.boolean()]),
});

export const workflowStageSchema = z.object({
  id: z.string().trim().min(1).max(50),
  name: z.string().trim().min(2).max(100),
  assignedRole: z.enum(USER_ROLES),
  isFinalApproval: z.boolean().default(false),
  rejectionEndsWorkflow: z.boolean().default(true),
  escalationHours: z.number().int().positive().optional(),
  onApproveNextStageId: z.string().trim().max(50).optional(),
  onRejectStatus: z.enum(['REJECTED', 'AWAITING_INFORMATION']).optional(),
  conditions: z.array(workflowConditionSchema).default([]),
});

export const createWorkflowDefinitionSchema = z.object({
  productId: objectIdStringSchema,
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().max(1000).optional(),
  stages: z.array(workflowStageSchema).min(1),
});

export type TCreateWorkflowDefinitionInput = z.infer<
  typeof createWorkflowDefinitionSchema
>;