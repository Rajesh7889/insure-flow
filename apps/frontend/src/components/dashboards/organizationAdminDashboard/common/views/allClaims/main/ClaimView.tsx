'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api-client';

type TClaim = {
  _id: string;
  claimNumber?: string;
  title?: string;
  requestedAmount?: number;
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

export function ClaimsView() {
  const router = useRouter();
  const [claims, setClaims] = useState<TClaim[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadClaims() {
      try {
        const response = await apiClient.get('/claims');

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
                    <span className={`badge ${statusClasses[claim.status] ?? 'badge-outline'}`}>
                      {claim.status}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="btn btn-xs btn-outline"
                      onClick={() =>
                        router.push(
                          `/organization-admin?view=claims&operation=details&id=${claim._id}`,
                        )
                      }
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
