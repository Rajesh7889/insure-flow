import type { Request, Response } from 'express';
import type { TDashboardFilter } from '@org/validations';
import { DashboardService } from './dashboard.service.js';

const dashboardService = new DashboardService();

export async function getDashboardSummary(req: Request, res: Response): Promise<void> {
  const summary = await dashboardService.getDashboardSummary(
    req.user!.organizationId,
    req.query as unknown as TDashboardFilter,
  );

  res.status(200).json({
    success: true,
    message: 'Dashboard summary fetched successfully',
    data: summary,
  });
}

export async function getClaimVolumeByProduct(req: Request, res: Response): Promise<void> {
  const report = await dashboardService.getClaimVolumeByProduct(
    req.user!.organizationId,
    req.query as unknown as TDashboardFilter,
  );

  res.status(200).json({
    success: true,
    message: 'Claim volume report fetched successfully',
    data: report,
  });
}
