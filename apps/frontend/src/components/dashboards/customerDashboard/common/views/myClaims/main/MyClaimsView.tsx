'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api-client';
import { ClaimStatusBadge } from '../../myClaims/common/ClaimStatusBadge';

type TClaim = {
  _id: string;
  amount: number;
  status: string;
  formData: {
    description?: string;
  };
};

export function MyClaimsView() {
  const router = useRouter();

  const [claims, setClaims] = useState<TClaim[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadClaims() {
      try {
        const response = await apiClient.get('/claims', {
          params: {
            page: 1,
            limit: 50,
          },
        });

        if (!ignore) {
          setClaims(response.data.data.items ?? []);
          setIsLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Unable to load claims');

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
            <tr className="bg-(--secondary) text-gray-100">
              <th>Claim</th>
              <th>Description</th>
              <th>Amount</th>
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
                <td colSpan={5} className="text-center text-gray-500">
                  No claims found.
                </td>
              </tr>
            )}

            {!isLoading &&
              claims.map((claim) => (
                <tr key={claim._id}>
                  <td>{claim._id}</td>

                  <td>{claim.formData?.description ?? '-'}</td>

                  <td>{claim.amount ?? 0}</td>

                  <td>
                    <ClaimStatusBadge status={claim.status} />
                  </td>

                  <td>
                    <button
                      type="button"
                      className="btn btn-xs btn-outline"
                      onClick={() => router.push(`/customer?view=claim-details&id=${claim._id}`)}
                    >
                      View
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
