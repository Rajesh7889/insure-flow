import { Router } from 'express';
import {
  createFormDefinitionSchema,
  formDefinitionFilterSchema,
  formDefinitionParamsSchema,
  updateFormDefinitionSchema,
} from '@org/validations';
import { authenticate } from '../../middleware/authenticate.middleware.js';
import { requireRoles } from '../../middleware/authorize.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import {
  archiveFormDefinition,
  createFormDefinition,
  getFormDefinition,
  getPublishedFormDefinition,
  listFormDefinitions,
  publishFormDefinition,
  updateDraftFormDefinition,
} from './form-definition.controller.js';

const formDefinitionRouter = Router();

formDefinitionRouter.use(authenticate);

formDefinitionRouter.post(
  '/',
  requireRoles('ORGANIZATION_ADMIN'),
  validate(createFormDefinitionSchema, 'body'),
  createFormDefinition,
);

formDefinitionRouter.get(
  '/',
  requireRoles('ORGANIZATION_ADMIN', 'CLAIMS_OFFICER', 'REVIEWER', 'CUSTOMER'),
  validate(formDefinitionFilterSchema, 'query'),
  listFormDefinitions,
);

formDefinitionRouter.get(
  '/published/product/:productId',
  requireRoles('ORGANIZATION_ADMIN', 'CLAIMS_OFFICER', 'REVIEWER', 'CUSTOMER'),
  getPublishedFormDefinition,
);

formDefinitionRouter.get(
  '/:id',
  requireRoles('ORGANIZATION_ADMIN', 'CLAIMS_OFFICER', 'REVIEWER', 'CUSTOMER'),
  validate(formDefinitionParamsSchema, 'params'),
  getFormDefinition,
);

formDefinitionRouter.patch(
  '/:id',
  requireRoles('ORGANIZATION_ADMIN'),
  validate(formDefinitionParamsSchema, 'params'),
  validate(updateFormDefinitionSchema, 'body'),
  updateDraftFormDefinition,
);

formDefinitionRouter.post(
  '/:id/publish',
  requireRoles('ORGANIZATION_ADMIN'),
  validate(formDefinitionParamsSchema, 'params'),
  publishFormDefinition,
);

formDefinitionRouter.post(
  '/:id/archive',
  requireRoles('ORGANIZATION_ADMIN'),
  validate(formDefinitionParamsSchema, 'params'),
  archiveFormDefinition,
);

export default formDefinitionRouter;
