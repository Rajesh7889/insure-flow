export type TClaimStatusSummary = {
  status: string;
  count: number;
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
  statusSummary: TClaimStatusSummary[];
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
