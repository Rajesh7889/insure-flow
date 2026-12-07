type TClaimStatusBadgeProps = {
  status: string;
};

const statusClasses: Record<string, string> = {
  DRAFT: 'badge-ghost',
  SUBMITTED: 'badge-info',
  UNDER_REVIEW: 'badge-warning',
  INFO_REQUESTED: 'badge-warning',
  APPROVED: 'badge-success',
  REJECTED: 'badge-error',
  ESCALATED: 'badge-warning',
};

export function ClaimStatusBadge({ status }: TClaimStatusBadgeProps) {
  return <span className={`badge ${statusClasses[status] ?? 'badge-outline'}`}>{status}</span>;
}
