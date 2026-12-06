import { Router } from 'express';
import { dashboardFilterSchema } from '@org/validations';
import { authenticate } from '../../middleware/authenticate.middleware.js';
import { requireRoles } from '../../middleware/authorize.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import { getClaimVolumeByProduct, getDashboardSummary } from './dashboard.controller.js';

const dashboardRouter = Router();

dashboardRouter.use(authenticate);

dashboardRouter.get(
  '/summary',
  requireRoles('ORGANIZATION_ADMIN', 'CLAIMS_OFFICER', 'REVIEWER'),
  validate(dashboardFilterSchema, 'query'),
  getDashboardSummary,
);

dashboardRouter.get(
  '/claim-volume',
  requireRoles('ORGANIZATION_ADMIN', 'CLAIMS_OFFICER', 'REVIEWER'),
  validate(dashboardFilterSchema, 'query'),
  getClaimVolumeByProduct,
);

export default dashboardRouter;
