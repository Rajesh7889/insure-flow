import type { Request, Response } from 'express';
import type { TClaimActionInput, TClaimFilter } from '@org/validations';
import { ClaimService } from './claim.service.js';
import { ClaimModel } from '@org/database';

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
  try {
    console.log('LIST CLAIMS USER:', req.user);
    console.log('LIST CLAIMS QUERY:', req.query);

    const result = await claimService.listClaims(
      req.user!.organizationId,
      req.user!.id,
      req.user!.role,
      req.query as unknown as TClaimFilter,
    );

    console.log('LIST CLAIMS RESULT:', result);

    res.status(200).json({
      success: true,
      message: 'Claims fetched successfully',
      data: {
        items: result.claims,
        total: result.pagination.total,
        page: result.pagination.page,
        limit: result.pagination.limit,
        totalPages: result.pagination.totalPages,
      },
    });
  } catch (error) {
    console.error('LIST CLAIMS FAILED:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to load claims',
    });
  }
}

export async function getCustomerClaimSummary(request: Request, response: Response) {
  try {
    const customerId = request.user?.id;
    const organizationId = request.user?.organizationId;

    if (!customerId || !organizationId) {
      return response.status(401).json({
        success: false,
        message: 'Unauthorized',
      });
    }

    const [totalClaims, pendingClaims, approvedClaims, rejectedClaims] = await Promise.all([
      ClaimModel.countDocuments({
        organizationId,
        customerId,
      }),

      ClaimModel.countDocuments({
        organizationId,
        customerId,
        status: {
          $in: ['SUBMITTED', 'UNDER_REVIEW', 'AWAITING_INFORMATION'],
        },
      }),

      ClaimModel.countDocuments({
        organizationId,
        customerId,
        status: 'APPROVED',
      }),

      ClaimModel.countDocuments({
        organizationId,
        customerId,
        status: 'REJECTED',
      }),
    ]);

    return response.status(200).json({
      success: true,
      message: 'Customer claim summary fetched successfully',
      data: {
        totalClaims,
        pendingClaims,
        approvedClaims,
        rejectedClaims,
      },
    });
  } catch (error) {
    return response.status(500).json({
      success: false,
      message: 'Unable to load customer claim summary',
    });
  }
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
    req.params.id as string,
    req.body as TClaimActionInput,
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
