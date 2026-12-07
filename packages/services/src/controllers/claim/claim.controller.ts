import type { Request, Response } from 'express';
import type { TClaimActionInput, TClaimFilter } from '@org/validations';
import { ClaimService } from './claim.service.js';

const claimService = new ClaimService();

export async function createClaim(req: Request, res: Response): Promise<void> {
  const claim = await claimService.createClaim(req.user!.organizationId, req.user!.id, req.body);

  res.status(201).json({
    success: true,
    message: 'Claim created successfully',
    data: claim,
  });
}

export async function listClaims(req: Request, res: Response): Promise<void> {
  const result = await claimService.listClaims(
    req.user!.organizationId,
    req.user!.id,
    req.user!.role,
    req.query as unknown as TClaimFilter,
  );
  console.log(result);
  res.status(200).json({
    success: true,
    message: 'Claims fetched successfully',
    data: result.claims,
    pagination: result.pagination,
  });
}

export async function getClaim(req: Request, res: Response): Promise<void> {
  const claim = await claimService.getClaim(
    req.user!.organizationId,
    req.params.id as string,
    req.user!.id,
    req.user!.role,
  );

  res.status(200).json({
    success: true,
    message: 'Claim fetched successfully',
    data: claim,
  });
}

export async function updateDraftClaim(req: Request, res: Response): Promise<void> {
  const claim = await claimService.updateDraftClaim(
    req.user!.organizationId,
    req.params.id as string,
    req.user!.id,
    req.body.formData ?? {},
    req.body.amount ?? 0,
  );

  res.status(200).json({
    success: true,
    message: 'Draft claim updated successfully',
    data: claim,
  });
}

export async function submitClaim(req: Request, res: Response): Promise<void> {
  const claim = await claimService.submitClaim(
    req.user!.organizationId,
    req.params.id as string,
    req.user!.id,
    {
      claimId: req.params.id as string,
      formData: req.body.formData ?? {},
    },
  );

  res.status(200).json({
    success: true,
    message: 'Claim submitted successfully',
    data: claim,
  });
}

export async function performClaimAction(req: Request, res: Response): Promise<void> {
  const claim = await claimService.performClaimAction(
    req.user!.organizationId,
    req.user!.id,
    req.user!.role,
    {
      ...req.body,
      claimId: req.params.id as string,
    } as TClaimActionInput,
  );

  res.status(200).json({
    success: true,
    message: 'Claim action completed successfully',
    data: claim,
  });
}

export async function cancelClaim(req: Request, res: Response): Promise<void> {
  await claimService.cancelClaim(req.user!.organizationId, req.params.id as string, req.user!.id);

  res.status(200).json({
    success: true,
    message: 'Claim cancelled successfully',
  });
}
