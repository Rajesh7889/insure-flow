'use client';

import { useEffect, useState } from 'react';
import apiClient from '@/lib/api-client';

type TOrganization = {
  _id: string;
  name: string;
  isActive?: boolean;
};

type TUser = {
  _id: string;
  name: string;
  email: string;
  role: string;
  isActive?: boolean;
};

type TClaim = {
  _id: string;
  amount: number;
  approvedAmount: number;
  status: string;
  formData: {
    description?: string;
  };
};

type TOverviewData = {
  totalOrganizations: number;
  totalUsers: number;
  totalClaims: number;
  pendingClaims: number;
  approvedClaims: number;
  rejectedClaims: number;
  totalClaimAmount: number;
  totalApprovedAmount: number;
  recentClaims: TClaim[];
};

const statusClasses: Record<string, string> = {
  DRAFT: 'badge-ghost',
  SUBMITTED: 'badge-info',
  UNDER_REVIEW: 'badge-warning',
  AWAITING_INFORMATION: 'badge-warning',
  APPROVED: 'badge-success',
  REJECTED: 'badge-error',
  CANCELLED: 'badge-ghost',
};

export function OverviewView() {
  const [data, setData] = useState<TOverviewData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadOverview() {
      try {
        const [organizationsResponse, usersResponse, claimsResponse] = await Promise.all([
          apiClient.get('/organizations'),
          apiClient.get('/users'),
          apiClient.get('/claims', {
            params: {
              page: 1,
              limit: 100,
            },
          }),
        ]);

        const organizations: TOrganization[] = organizationsResponse.data.data.items ?? [];

        const users: TUser[] = usersResponse.data.data.items ?? [];

        const claims: TClaim[] = claimsResponse.data.data.items ?? [];

        const pendingClaims = claims.filter((claim) =>
          ['SUBMITTED', 'UNDER_REVIEW', 'AWAITING_INFORMATION'].includes(claim.status),
        ).length;

        const approvedClaims = claims.filter((claim) => claim.status === 'APPROVED').length;

        const rejectedClaims = claims.filter((claim) => claim.status === 'REJECTED').length;

        const totalClaimAmount = claims.reduce((total, claim) => total + (claim.amount ?? 0), 0);

        const totalApprovedAmount = claims.reduce(
          (total, claim) => total + (claim.approvedAmount ?? 0),
          0,
        );

        if (!ignore) {
          setData({
            totalOrganizations: organizations.length,
            totalUsers: users.length,
            totalClaims: claims.length,
            pendingClaims,
            approvedClaims,
            rejectedClaims,
            totalClaimAmount,
            totalApprovedAmount,
            recentClaims: claims.slice(0, 5),
          });

          setIsLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Unable to load overview');

          setIsLoading(false);
        }
      }
    }

    loadOverview();

    return () => {
      ignore = true;
    };
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center p-10">
        <span className="loading loading-spinner loading-lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
          <p className="text-sm text-gray-400">Organizations</p>

          <p className="mt-2 text-3xl font-bold text-gray-100">{data?.totalOrganizations ?? 0}</p>
        </div>

        <div className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
          <p className="text-sm text-gray-400">Users</p>

          <p className="mt-2 text-3xl font-bold text-gray-100">{data?.totalUsers ?? 0}</p>
        </div>

        <div className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
          <p className="text-sm text-gray-400">Total Claims</p>

          <p className="mt-2 text-3xl font-bold text-gray-100">{data?.totalClaims ?? 0}</p>
        </div>

        <div className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
          <p className="text-sm text-gray-400">Pending Claims</p>

          <p className="mt-2 text-3xl font-bold text-gray-100">{data?.pendingClaims ?? 0}</p>
        </div>

        <div className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
          <p className="text-sm text-gray-400">Approved Claims</p>

          <p className="mt-2 text-3xl font-bold text-gray-100">{data?.approvedClaims ?? 0}</p>
        </div>

        <div className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
          <p className="text-sm text-gray-400">Rejected Claims</p>

          <p className="mt-2 text-3xl font-bold text-gray-100">{data?.rejectedClaims ?? 0}</p>
        </div>

        <div className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
          <p className="text-sm text-gray-400">Total Claim Amount</p>

          <p className="mt-2 text-3xl font-bold text-gray-100">{data?.totalClaimAmount ?? 0}</p>
        </div>

        <div className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
          <p className="text-sm text-gray-400">Approved Amount</p>

          <p className="mt-2 text-3xl font-bold text-gray-100">{data?.totalApprovedAmount ?? 0}</p>
        </div>
      </div>

      <div className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
        <h2 className="text-lg font-bold text-gray-100">Recent Claims</h2>

        <div className="mt-4 overflow-x-auto">
          <table className="table">
            <thead>
              <tr className="text-gray-300">
                <th>Claim</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {!data?.recentClaims.length && (
                <tr>
                  <td colSpan={4} className="text-center text-gray-500">
                    No recent claims found.
                  </td>
                </tr>
              )}

              {data?.recentClaims.map((claim) => (
                <tr key={claim._id}>
                  <td>{claim._id}</td>

                  <td>{claim.formData?.description ?? '-'}</td>

                  <td>{claim.amount ?? 0}</td>

                  <td>
                    <span className={`badge ${statusClasses[claim.status] ?? 'badge-outline'}`}>
                      {claim.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
