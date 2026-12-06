import type { Request, Response } from 'express';
import type { TClaimDocumentFilter, TReviewDocumentInput } from '@org/validations';
import { ApiError } from '../../common/api-error.js';
import { ClaimDocumentService } from './document.service.js';

const claimDocumentService = new ClaimDocumentService();

export async function uploadDocument(req: Request, res: Response): Promise<void> {
  const file = req.file;

  if (!file) {
    throw new ApiError(400, 'Document file is required');
  }

  const document = await claimDocumentService.uploadDocument(
    req.user!.organizationId,
    req.params.claimId as string,
    req.user!.id,
    req.body.documentType,
    {
      originalName: file.originalname,
      storedFileName: file.filename,
      mimeType: file.mimetype,
      fileSize: file.size,
    },
  );

  res.status(201).json({
    success: true,
    message: 'Document uploaded successfully',
    data: document,
  });
}

export async function listClaimDocuments(req: Request, res: Response): Promise<void> {
  const result = await claimDocumentService.listClaimDocuments(
    req.user!.organizationId,
    req.params.claimId as string,
    req.user!.id,
    req.user!.role,
    req.query as unknown as TClaimDocumentFilter,
  );

  res.status(200).json({
    success: true,
    message: 'Claim documents fetched successfully',
    data: result.documents,
    pagination: result.pagination,
  });
}

export async function getClaimDocument(req: Request, res: Response): Promise<void> {
  const document = await claimDocumentService.getClaimDocument(
    req.user!.organizationId,
    req.params.claimId as string,
    req.params.documentId as string,
    req.user!.id,
    req.user!.role,
  );

  res.status(200).json({
    success: true,
    message: 'Claim document fetched successfully',
    data: document,
  });
}

export async function reviewDocument(req: Request, res: Response): Promise<void> {
  const document = await claimDocumentService.reviewDocument(
    req.user!.organizationId,
    req.params.claimId as string,
    req.params.documentId as string,
    req.user!.id,
    req.body as TReviewDocumentInput,
  );

  res.status(200).json({
    success: true,
    message: 'Document review updated successfully',
    data: document,
  });
}

export async function deleteDocument(req: Request, res: Response): Promise<void> {
  await claimDocumentService.deleteDocument(
    req.user!.organizationId,
    req.params.claimId as string,
    req.params.documentId as string,
    req.user!.id,
  );

  res.status(200).json({
    success: true,
    message: 'Document deleted successfully',
  });
}
