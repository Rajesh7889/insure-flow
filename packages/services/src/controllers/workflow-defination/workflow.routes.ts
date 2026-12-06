import { Router } from 'express';
import {
  createWorkflowDefinitionSchema,
  updateWorkflowDefinitionSchema,
  workflowDefinitionFilterSchema,
  workflowDefinitionParamsSchema,
} from '@org/validations';
import { authenticate } from '../../middleware/authenticate.middleware.js';
import { requireRoles } from '../../middleware/authorize.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import {
  archiveWorkflowDefinition,
  createWorkflowDefinition,
  getPublishedWorkflowDefinition,
  getWorkflowDefinition,
  listWorkflowDefinitions,
  publishWorkflowDefinition,
  updateDraftWorkflowDefinition,
} from './workflow.controller.js';

const workflowDefinitionRouter = Router();

workflowDefinitionRouter.use(authenticate);

workflowDefinitionRouter.post(
  '/',
  requireRoles('ORGANIZATION_ADMIN'),
  validate(createWorkflowDefinitionSchema, 'body'),
  createWorkflowDefinition,
);

workflowDefinitionRouter.get(
  '/',
  requireRoles('ORGANIZATION_ADMIN', 'CLAIMS_OFFICER', 'REVIEWER', 'CUSTOMER'),
  validate(workflowDefinitionFilterSchema, 'query'),
  listWorkflowDefinitions,
);

workflowDefinitionRouter.get(
  '/published/product/:productId',
  requireRoles('ORGANIZATION_ADMIN', 'CLAIMS_OFFICER', 'REVIEWER', 'CUSTOMER'),
  getPublishedWorkflowDefinition,
);

workflowDefinitionRouter.get(
  '/:id',
  requireRoles('ORGANIZATION_ADMIN', 'CLAIMS_OFFICER', 'REVIEWER', 'CUSTOMER'),
  validate(workflowDefinitionParamsSchema, 'params'),
  getWorkflowDefinition,
);

workflowDefinitionRouter.patch(
  '/:id',
  requireRoles('ORGANIZATION_ADMIN'),
  validate(workflowDefinitionParamsSchema, 'params'),
  validate(updateWorkflowDefinitionSchema, 'body'),
  updateDraftWorkflowDefinition,
);

workflowDefinitionRouter.post(
  '/:id/publish',
  requireRoles('ORGANIZATION_ADMIN'),
  validate(workflowDefinitionParamsSchema, 'params'),
  publishWorkflowDefinition,
);

workflowDefinitionRouter.post(
  '/:id/archive',
  requireRoles('ORGANIZATION_ADMIN'),
  validate(workflowDefinitionParamsSchema, 'params'),
  archiveWorkflowDefinition,
);

export default workflowDefinitionRouter;
