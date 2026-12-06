import { apiClient } from '../api-client';

export type TDashboardFilter = {
  fromDate?: string;
  toDate?: string;
  productId?: string;
  insuranceType?: string;
  status?: string;
};

export type TDashboardSummary = {
  totalClaims: number;
  pendingClaims: number;
  approvedClaims: number;
  rejectedClaims: number;
  requestedAmount: number;
  approvedAmount: number;
  averageProcessingTimeInHours: number | null;
  claimsApproachingDeadline: number;
  statusSummary: { status: string; count: number }[];
};

export type TClaimVolumeByProduct = {
  productId: string;
  productName: string;
  totalClaims: number;
  approvedClaims: number;
  rejectedClaims: number;
  approvalRate: number;
  totalRequestedAmount: number;
  totalApprovedAmount: number;
  averageProcessingTimeInHours: number | null;
};

export async function getDashboardSummary(filters: TDashboardFilter): Promise<TDashboardSummary> {
  const response = await apiClient.get<{ data: TDashboardSummary }>('/dashboard/summary', {
    params: filters,
  });
  return response.data.data;
}

export async function getClaimVolumeByProduct(
  filters: TDashboardFilter,
): Promise<TClaimVolumeByProduct[]> {
  const response = await apiClient.get<{ data: TClaimVolumeByProduct[] }>(
    '/dashboard/claim-volume',
    { params: filters },
  );

  return response.data.data;
}
