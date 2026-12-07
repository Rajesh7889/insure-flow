import { ProtectedRoute, OrganizationAdminDashboard } from '@/components';

export default async function OrganizationAdminPage({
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
    <ProtectedRoute allowedRoles={['ORGANIZATION_ADMIN']}>
      <OrganizationAdminDashboard
        view={(params.view as never) ?? 'overview'}
        operation={params.operation}
        recordId={params.id}
      />
    </ProtectedRoute>
  );
}
