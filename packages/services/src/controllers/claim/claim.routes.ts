import { Router } from 'express';
import {
  claimActionSchema,
  claimFilterSchema,
  createClaimSchema,
  submitClaimSchema,
} from '@org/validations';
import { authenticate } from '../../middleware/authenticate.middleware.js';
import { requireRoles } from '../../middleware/authorize.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import {
  cancelClaim,
  createClaim,
  getClaim,
  listClaims,
  performClaimAction,
  submitClaim,
  updateDraftClaim,
  getCustomerClaimSummary,
} from './claim.controller.js';

const claimRouter = Router();

claimRouter.use(authenticate);

claimRouter.post('/', requireRoles('CUSTOMER'), validate(createClaimSchema, 'body'), createClaim);

claimRouter.get('/customer/summary', requireRoles('CUSTOMER'), getCustomerClaimSummary);

claimRouter.get(
  '/',
  requireRoles('SUPER_ADMIN', 'ORGANIZATION_ADMIN', 'CLAIMS_OFFICER', 'REVIEWER', 'CUSTOMER'),
  validate(claimFilterSchema, 'query'),
  listClaims,
);

claimRouter.get(
  '/:id',
  requireRoles('CUSTOMER', 'CLAIMS_OFFICER', 'REVIEWER', 'ORGANIZATION_ADMIN'),
  getClaim,
);

claimRouter.patch('/:id', requireRoles('CUSTOMER'), updateDraftClaim);

claimRouter.post(
  '/:id/submit',
  requireRoles('CUSTOMER'),
  validate(submitClaimSchema, 'body'),
  submitClaim,
);

claimRouter.post(
  '/:id/actions',
  requireRoles('CLAIMS_OFFICER', 'REVIEWER', 'ORGANIZATION_ADMIN'),
  validate(claimActionSchema, 'body'),
  performClaimAction,
);

claimRouter.post('/:id/cancel', requireRoles('CUSTOMER'), cancelClaim);

export default claimRouter;
