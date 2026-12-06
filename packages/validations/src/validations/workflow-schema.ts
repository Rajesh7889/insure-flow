import { z } from 'zod';
import { USER_ROLES } from '../constants/index.js';
import { objectIdStringSchema } from './common-schema.js';
import { TWorkflowStage } from '../types/workflow.types.js';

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

export const createWorkflowDefinitionSchema = z
  .object({
    productId: objectIdStringSchema,
    name: z.string().trim().min(2).max(120),
    description: z.string().trim().max(1000).optional(),
    stages: z.array(workflowStageSchema).min(1),
  })
  .superRefine((value, context) => {
    validateWorkflowStages(value.stages, context);
  });

export type TCreateWorkflowDefinitionInput = z.infer<typeof createWorkflowDefinitionSchema>;

export const updateWorkflowDefinitionSchema = z
  .object({
    name: z.string().trim().min(2).max(120).optional(),
    description: z.string().trim().max(1000).optional(),
    stages: z.array(workflowStageSchema).min(1).optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: 'At least one field must be provided',
  })
  .superRefine((value, context) => {
    if (value.stages) {
      validateWorkflowStages(value.stages, context);
    }
  });

export const workflowDefinitionParamsSchema = z.object({
  id: objectIdStringSchema,
});

export const workflowDefinitionFilterSchema = z.object({
  productId: objectIdStringSchema.optional(),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional(),
  search: z.string().trim().max(100).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  sortBy: z.enum(['name', 'version', 'createdAt', 'updatedAt']).default('createdAt'),
  sortDirection: z.enum(['asc', 'desc']).default('desc'),
});

function validateWorkflowStages(stages: TWorkflowStage[], context: z.RefinementCtx): void {
  const stageIds = new Set(stages.map((stage) => stage.id));

  if (stageIds.size !== stages.length) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['stages'],
      message: 'Duplicate stage IDs are not allowed',
    });
  }

  stages.forEach((stage, index) => {
    if (stage.onApproveNextStageId && !stageIds.has(stage.onApproveNextStageId)) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['stages', index, 'onApproveNextStageId'],
        message: `Stage "${stage.onApproveNextStageId}" does not exist`,
      });
    }

    if (stage.isFinalApproval && stage.onApproveNextStageId) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['stages', index, 'onApproveNextStageId'],
        message: 'A final approval stage cannot define a next approval stage',
      });
    }
  });

  const finalApprovalStages = stages.filter((stage) => stage.isFinalApproval);

  if (finalApprovalStages.length !== 1) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['stages'],
      message: 'Workflow must have exactly one final approval stage',
    });
  }
}

export type TUpdateWorkflowDefinitionInput = z.infer<typeof updateWorkflowDefinitionSchema>;

export type TWorkflowDefinitionFilter = z.infer<typeof workflowDefinitionFilterSchema>;
