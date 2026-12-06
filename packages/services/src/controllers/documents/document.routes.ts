import { Router } from 'express';
import {
  claimDocumentFilterSchema,
  claimDocumentParamsSchema,
  reviewDocumentSchema,
  uploadDocumentSchema,
} from '@org/validations';
import { authenticate } from '../../middleware/authenticate.middleware.js';
import { requireRoles } from '../../middleware/authorize.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import { uploadClaimDocument } from '../../middleware/upload.middleware.js';
import {
  deleteDocument,
  getClaimDocument,
  listClaimDocuments,
  reviewDocument,
  uploadDocument,
} from './document.controller.js';

const claimDocumentRouter = Router();

claimDocumentRouter.use(authenticate);

claimDocumentRouter.post(
  '/:claimId/documents',
  requireRoles('CUSTOMER'),
  uploadClaimDocument,
  validate(uploadDocumentSchema, 'body'),
  uploadDocument,
);

claimDocumentRouter.get(
  '/:claimId/documents',
  requireRoles('CUSTOMER', 'CLAIMS_OFFICER', 'REVIEWER', 'ORGANIZATION_ADMIN'),
  validate(claimDocumentFilterSchema, 'query'),
  listClaimDocuments,
);

claimDocumentRouter.get(
  '/:claimId/documents/:documentId',
  requireRoles('CUSTOMER', 'CLAIMS_OFFICER', 'REVIEWER', 'ORGANIZATION_ADMIN'),
  validate(claimDocumentParamsSchema, 'params'),
  getClaimDocument,
);

claimDocumentRouter.patch(
  '/:claimId/documents/:documentId/review',
  requireRoles('CLAIMS_OFFICER', 'REVIEWER', 'ORGANIZATION_ADMIN'),
  validate(claimDocumentParamsSchema, 'params'),
  validate(reviewDocumentSchema, 'body'),
  reviewDocument,
);

claimDocumentRouter.delete(
  '/:claimId/documents/:documentId',
  requireRoles('CUSTOMER'),
  validate(claimDocumentParamsSchema, 'params'),
  deleteDocument,
);

export default claimDocumentRouter;
