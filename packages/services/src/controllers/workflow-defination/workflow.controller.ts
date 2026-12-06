import type { Request, Response } from 'express';
import type { TWorkflowDefinitionFilter } from '@org/validations';
import { WorkflowDefinitionService } from './workflow.service.js';

const workflowDefinitionService = new WorkflowDefinitionService();

export async function createWorkflowDefinition(req: Request, res: Response): Promise<void> {
  const workflowDefinition = await workflowDefinitionService.createWorkflowDefinition(
    req.user!.organizationId,
    req.user!.id,
    req.body,
  );

  res.status(201).json({
    success: true,
    message: 'Workflow definition created successfully',
    data: workflowDefinition,
  });
}

export async function listWorkflowDefinitions(req: Request, res: Response): Promise<void> {
  const result = await workflowDefinitionService.listWorkflowDefinitions(
    req.user!.organizationId,
    req.query as unknown as TWorkflowDefinitionFilter,
  );

  res.status(200).json({
    success: true,
    message: 'Workflow definitions fetched successfully',
    data: result.workflowDefinitions,
    pagination: result.pagination,
  });
}

export async function getWorkflowDefinition(req: Request, res: Response): Promise<void> {
  const workflowDefinition = await workflowDefinitionService.getWorkflowDefinition(
    req.user!.organizationId,
    req.params.id as string,
  );

  res.status(200).json({
    success: true,
    message: 'Workflow definition fetched successfully',
    data: workflowDefinition,
  });
}

export async function updateDraftWorkflowDefinition(req: Request, res: Response): Promise<void> {
  const workflowDefinition = await workflowDefinitionService.updateDraftWorkflowDefinition(
    req.user!.organizationId,
    req.params.id as string,
    req.body,
  );

  res.status(200).json({
    success: true,
    message: 'Draft workflow definition updated successfully',
    data: workflowDefinition,
  });
}

export async function publishWorkflowDefinition(req: Request, res: Response): Promise<void> {
  const workflowDefinition = await workflowDefinitionService.publishWorkflowDefinition(
    req.user!.organizationId,
    req.user!.id,
    req.params.id as string,
  );

  res.status(200).json({
    success: true,
    message: 'Workflow definition published successfully',
    data: workflowDefinition,
  });
}

export async function archiveWorkflowDefinition(req: Request, res: Response): Promise<void> {
  await workflowDefinitionService.archiveWorkflowDefinition(
    req.user!.organizationId,
    req.params.id as string,
  );

  res.status(200).json({
    success: true,
    message: 'Workflow definition archived successfully',
  });
}

export async function getPublishedWorkflowDefinition(req: Request, res: Response): Promise<void> {
  const workflowDefinition = await workflowDefinitionService.getPublishedWorkflowDefinition(
    req.user!.organizationId,
    req.params.productId as string,
  );

  res.status(200).json({
    success: true,
    message: 'Published workflow definition fetched successfully',
    data: workflowDefinition,
  });
}
