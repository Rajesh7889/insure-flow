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
  archiveForm,
  createForm,
  getForm,
  listForms,
  publishForm,
  updateDraftForm,
} from './form-definition.controller.js';

const formDefinitionRouter = Router();

formDefinitionRouter.use(authenticate);

formDefinitionRouter.post(
  '/',
  requireRoles('ORGANIZATION_ADMIN'),
  validate(createFormDefinitionSchema, 'body'),
  createForm,
);

formDefinitionRouter.get(
  '/',
  requireRoles('ORGANIZATION_ADMIN', 'CLAIMS_OFFICER', 'REVIEWER', 'CUSTOMER'),
  validate(formDefinitionFilterSchema, 'query'),
  listForms,
);

formDefinitionRouter.get(
  '/:id',
  requireRoles('ORGANIZATION_ADMIN', 'CLAIMS_OFFICER', 'REVIEWER', 'CUSTOMER'),
  validate(formDefinitionParamsSchema, 'params'),
  getForm,
);

formDefinitionRouter.patch(
  '/:id',
  requireRoles('ORGANIZATION_ADMIN'),
  validate(formDefinitionParamsSchema, 'params'),
  validate(updateFormDefinitionSchema, 'body'),
  updateDraftForm,
);

formDefinitionRouter.post(
  '/:id/publish',
  requireRoles('ORGANIZATION_ADMIN'),
  validate(formDefinitionParamsSchema, 'params'),
  publishForm,
);

formDefinitionRouter.post(
  '/:id/archive',
  requireRoles('ORGANIZATION_ADMIN'),
  validate(formDefinitionParamsSchema, 'params'),
  archiveForm,
);

export default formDefinitionRouter;
