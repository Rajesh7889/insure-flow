'use client';

import apiClient from '@/lib/api-client';
import { useEffect, useState } from 'react';

type TClaimSummary = {
  totalClaims: number;
  pendingClaims: number;
  approvedClaims: number;
  rejectedClaims: number;
};

export function OverviewMetrics() {
  const [summary, setSummary] = useState<TClaimSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadSummary() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await apiClient.get('/claims/customer/summary');

        if (!ignore) {
          setSummary(response.data.data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Unable to load summary');
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadSummary();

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

  if (error) {
    return (
      <div className="alert alert-error">
        <span>{error}</span>
      </div>
    );
  }

  const cards = [
    {
      label: 'Total Claims',
      value: summary?.totalClaims ?? 0,
    },
    {
      label: 'Pending Claims',
      value: summary?.pendingClaims ?? 0,
    },
    {
      label: 'Approved Claims',
      value: summary?.approvedClaims ?? 0,
    },
    {
      label: 'Rejected Claims',
      value: summary?.rejectedClaims ?? 0,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-xl border border-base-300 bg-base-100 p-4 shadow-sm"
        >
          <p className="text-sm text-base-content/60">{card.label}</p>

          <p className="mt-1 text-2xl font-bold">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
