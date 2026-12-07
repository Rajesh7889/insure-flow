import { Router } from 'express';
import {
  createInsuranceProductSchema,
  insuranceProductFilterSchema,
  insuranceProductParamsSchema,
  updateInsuranceProductSchema,
} from '@org/validations';
import { authenticate } from '../../middleware/authenticate.middleware.js';
import { requireRoles } from '../../middleware/authorize.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct,
} from './insurance-product.controller.js';

const insuranceProductRouter = Router();

insuranceProductRouter.use(authenticate);

insuranceProductRouter.post(
  '/',
  requireRoles('SUPER_ADMIN', 'ORGANIZATION_ADMIN'),
  validate(createInsuranceProductSchema, 'body'),
  createProduct,
);

insuranceProductRouter.get(
  '/',
  requireRoles('ORGANIZATION_ADMIN', 'CLAIMS_OFFICER', 'REVIEWER', 'CUSTOMER'),
  validate(insuranceProductFilterSchema, 'query'),
  listProducts,
);

insuranceProductRouter.get(
  '/:id',
  requireRoles('ORGANIZATION_ADMIN', 'CLAIMS_OFFICER', 'REVIEWER', 'CUSTOMER'),
  validate(insuranceProductParamsSchema, 'params'),
  getProduct,
);

insuranceProductRouter.patch(
  '/:id',
  requireRoles('ORGANIZATION_ADMIN'),
  validate(insuranceProductParamsSchema, 'params'),
  validate(updateInsuranceProductSchema, 'body'),
  updateProduct,
);

insuranceProductRouter.delete(
  '/:id',
  requireRoles('ORGANIZATION_ADMIN'),
  validate(insuranceProductParamsSchema, 'params'),
  deleteProduct,
);

export default insuranceProductRouter;
