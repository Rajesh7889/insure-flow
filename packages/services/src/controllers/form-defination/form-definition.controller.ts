import type { Request, Response } from 'express';
import type { TFormDefinitionFilter } from '@org/validations';
import { FormDefinitionService } from './form-definition.service.js';

const formDefinitionService = new FormDefinitionService();

export async function createFormDefinition(req: Request, res: Response): Promise<void> {
  const formDefinition = await formDefinitionService.createFormDefinition(
    req.user!.organizationId,
    req.user!.id,
    req.body,
  );

  res.status(201).json({
    success: true,
    message: 'Form definition created successfully',
    data: formDefinition,
  });
}

export async function listFormDefinitions(req: Request, res: Response): Promise<void> {
  const result = await formDefinitionService.listFormDefinitions(
    req.user!.organizationId,
    req.query as unknown as TFormDefinitionFilter,
  );

  res.status(200).json({
    success: true,
    message: 'Form definitions fetched successfully',
    data: result.formDefinitions,
    pagination: result.pagination,
  });
}

export async function getFormDefinition(req: Request, res: Response): Promise<void> {
  const formDefinition = await formDefinitionService.getFormDefinition(
    req.user!.organizationId,
    req.params.id as string,
  );

  res.status(200).json({
    success: true,
    message: 'Form definition fetched successfully',
    data: formDefinition,
  });
}

export async function updateDraftFormDefinition(req: Request, res: Response): Promise<void> {
  const formDefinition = await formDefinitionService.updateDraftFormDefinition(
    req.user!.organizationId,
    req.params.id as string,
    req.body,
  );

  res.status(200).json({
    success: true,
    message: 'Draft form definition updated successfully',
    data: formDefinition,
  });
}

export async function publishFormDefinition(req: Request, res: Response): Promise<void> {
  const formDefinition = await formDefinitionService.publishFormDefinition(
    req.user!.organizationId,
    req.user!.id,
    req.params.id as string,
  );

  res.status(200).json({
    success: true,
    message: 'Form definition published successfully',
    data: formDefinition,
  });
}

export async function archiveFormDefinition(req: Request, res: Response): Promise<void> {
  await formDefinitionService.archiveFormDefinition(
    req.user!.organizationId,
    req.params.id as string,
  );

  res.status(200).json({
    success: true,
    message: 'Form definition archived successfully',
  });
}

export async function getPublishedFormDefinition(req: Request, res: Response): Promise<void> {
  const formDefinition = await formDefinitionService.getPublishedFormDefinition(
    req.user!.organizationId,
    req.params.productId as string,
  );

  res.status(200).json({
    success: true,
    message: 'Published form definition fetched successfully',
    data: formDefinition,
  });
}
