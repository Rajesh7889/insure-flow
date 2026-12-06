import type { Request, Response } from 'express';
import { FormDefinitionService } from './form-defination.service.js';
import { TFormDefinitionFilter } from '@org/validations';

const formDefinitionService = new FormDefinitionService();

export async function createForm(req: Request, res: Response): Promise<void> {
  const form = await formDefinitionService.createForm(
    req.user!.organizationId,
    req.user!.id,
    req.body,
  );

  res.status(201).json({
    success: true,
    message: 'Form definition created successfully',
    data: form,
  });
}

export async function listForms(req: Request, res: Response): Promise<void> {
  const result = await formDefinitionService.listForms(
    req.user!.organizationId,
    req.query as unknown as TFormDefinitionFilter,
  );
  res.status(200).json({
    success: true,
    message: 'Form definitions fetched successfully',
    data: result.forms,
    pagination: result.pagination,
  });
}

export async function getForm(req: Request, res: Response): Promise<void> {
  const form = await formDefinitionService.getForm(
    req.user!.organizationId,
    req.params.id as string,
  );

  res.status(200).json({
    success: true,
    message: 'Form definition fetched successfully',
    data: form,
  });
}

export async function updateDraftForm(req: Request, res: Response): Promise<void> {
  const form = await formDefinitionService.updateDraftForm(
    req.user!.organizationId,
    req.params.id as string,
    req.body,
  );

  res.status(200).json({
    success: true,
    message: 'Draft form definition updated successfully',
    data: form,
  });
}

export async function publishForm(req: Request, res: Response): Promise<void> {
  const form = await formDefinitionService.publishForm(
    req.user!.organizationId,
    req.user!.id,
    String(req.params.id),
  );

  res.status(200).json({
    success: true,
    message: 'Form definition published successfully',
    data: form,
  });
}

export async function archiveForm(req: Request, res: Response): Promise<void> {
  await formDefinitionService.archiveForm(req.user!.organizationId, String(req.params.id));

  res.status(200).json({
    success: true,
    message: 'Form definition archived successfully',
  });
}

export async function getPublishedFormByProduct(req: Request, res: Response): Promise<void> {
  const form = await formDefinitionService.getPublishedFormByProduct(
    req.user!.organizationId,
    String(req.params.insuranceProductId),
  );

  res.status(200).json({
    success: true,
    message: 'Published form definition fetched successfully',
    data: form,
  });
}
