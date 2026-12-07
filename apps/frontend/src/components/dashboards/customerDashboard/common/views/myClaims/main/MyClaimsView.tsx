'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api-client';
import { ClaimStatusBadge } from '../common';

type TClaim = {
  _id: string;
  claimNumber?: string;
  title?: string;
  requestedAmount?: number;
  status: string;
};

export function MyClaimsView() {
  const router = useRouter();
  const [claims, setClaims] = useState<TClaim[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadClaims = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiClient.get('/claims', {
        params: {
          page: 1,
          limit: 50,
        },
      });

      setClaims(response.data.data.items ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load claims');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // loadClaims();
  }, [loadClaims]);

  return (
    <div className="space-y-4">
      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-base-300">
        <table className="table">
          <thead>
            <tr>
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
                <td colSpan={5} className="text-center text-base-content/60">
                  No claims found.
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
                    {' '}
                    <ClaimStatusBadge status={claim.status} />{' '}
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
