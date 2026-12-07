import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.middleware.js';
import { requireRoles } from '../../middleware/authorize.middleware.js';
import { createOrganization, listOrganizations } from './organization.controller.js';

const organizationRouter = Router();

organizationRouter.use(authenticate);

organizationRouter.get('/', requireRoles('SUPER_ADMIN'), listOrganizations);

organizationRouter.post('/', requireRoles('SUPER_ADMIN'), createOrganization);

// organizationRouter.post(
//   '/',
//   requireRoles('SUPER_ADMIN', 'ORGANIZATION_ADMIN'),
//   createInsuranceProduct,
// );
export default organizationRouter;
