import { ProtectedRoute, SuperAdminDashboard } from '@/components';

export default async function SuperAdminPage({
  searchParams,
}: {
  searchParams: Promise<{
    view?: string;
    operation?: 'create' | 'update' | 'details' | 'delete';
    id?: string;
  }>;
}) {
  const params = await searchParams;

  return (
    <ProtectedRoute allowedRoles={['SUPER_ADMIN']}>
      <SuperAdminDashboard
        view={(params.view as never) ?? 'overview'}
        operation={params.operation}
        recordId={params.id}
      />
    </ProtectedRoute>
  );
}
