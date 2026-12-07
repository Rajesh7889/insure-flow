import { CustomerDashboard, ProtectedRoute } from '@/components';

export default async function CustomerPage({
  searchParams,
}: {
  searchParams: Promise<{
    view: string;
    operation?: 'create' | 'details';
    id?: string;
  }>;
}) {
  const params = await searchParams;

  return (
    <ProtectedRoute allowedRoles={['CUSTOMER']}>
      <CustomerDashboard
        view={(params.view as never) ?? 'overview'}
        operation={params.operation}
        claimId={params.id}
      />
    </ProtectedRoute>
  );
}
