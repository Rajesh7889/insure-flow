import { ProtectedRoute } from '@/components';
import { ClaimsOfficerDashboard } from '@/components';

export default async function ClaimsOfficerPage({
  searchParams,
}: {
  searchParams: Promise<{
    view?: string;
    operation?: 'details';
    id?: string;
  }>;
}) {
  const params = await searchParams;

  return (
    <ProtectedRoute allowedRoles={['CLAIMS_OFFICER']}>
      <ClaimsOfficerDashboard
        view={(params.view as never) ?? 'overview'}
        operation={params.operation}
        claimId={params.id}
      />
    </ProtectedRoute>
  );
}
