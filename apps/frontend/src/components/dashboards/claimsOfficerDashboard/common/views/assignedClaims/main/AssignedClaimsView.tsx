'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api-client';
import { ClaimStatusBadge } from '@/components/dashboards/customerDashboard/common/views/myClaims';

type TClaim = {
  _id: string;
  claimNumber?: string;
  title?: string;
  requestedAmount?: number;
  status: string;
};

export function AssignedClaimsView() {
  const router = useRouter();
  const [claims, setClaims] = useState<TClaim[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadClaims() {
      try {
        const response = await apiClient.get('/claims/assigned');

        if (!ignore) {
          setClaims(response.data.data.items ?? []);
          setIsLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Unable to load assigned claims');

          setIsLoading(false);
        }
      }
    }

    loadClaims();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="space-y-4">
      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-(--secondary)">
        <table className="table">
          <thead>
            <tr className="bg-(--secondary) text-(--primary)">
              <th>Claim</th>
              <th>Title</th>
              <th>Requested Amount</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>

          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={5} className="text-center">
                  <span className="loading loading-spinner" />
                </td>
              </tr>
            )}

            {!isLoading && claims.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-(--tertiary)">
                  No assigned claims found.
                </td>
              </tr>
            )}

            {!isLoading &&
              claims.map((claim) => (
                <tr key={claim._id}>
                  <td>{claim.claimNumber ?? claim._id}</td>

                  <td>{claim.title ?? '-'}</td>

                  <td>{claim.requestedAmount ?? 0}</td>

                  <td>
                    <ClaimStatusBadge status={claim.status} />
                  </td>

                  <td>
                    <button
                      type="button"
                      className="btn btn-xs btn-outline"
                      onClick={() =>
                        router.push(`/claims-officer?view=claim-details&id=${claim._id}`)
                      }
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
