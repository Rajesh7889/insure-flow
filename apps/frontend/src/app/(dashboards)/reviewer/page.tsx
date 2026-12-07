import { ProtectedRoute } from '@/components';
import { ReviewerDashboard } from '@/components';

export default async function ReviewerPage({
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
    <ProtectedRoute allowedRoles={['REVIEWER']}>
      <ReviewerDashboard
        view={(params.view as never) ?? 'overview'}
        operation={params.operation}
        claimId={params.id}
      />
    </ProtectedRoute>
  );
}
