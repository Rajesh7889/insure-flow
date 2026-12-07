'use client';

import { useCallback, useEffect, useState } from 'react';
import apiClient from '@/lib/api-client';
import { Button } from '@/components';
import { ClaimStatusBadge } from '../../myClaims/common';

type TClaim = {
  _id: string;
  claimNumber?: string;
  title?: string;
  description?: string;
  requestedAmount?: number;
  status: string;
};

type TClaimDetailViewProps = {
  claimId: string;
};

export function ClaimDetailView({ claimId }: TClaimDetailViewProps) {
  const [claim, setClaim] = useState<TClaim | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadClaim = useCallback(async () => {
    try {
      const response = await apiClient.get(`/claims/${claimId}`);

      setClaim(response.data.data);
      setError(null);
      setIsLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load claim');

      setIsLoading(false);
    }
  }, [claimId]);

  useEffect(() => {
    let ignore = false;

    async function loadClaimData() {
      try {
        const response = await apiClient.get(`/claims/${claimId}`);

        if (!ignore) {
          setClaim(response.data.data);
          setError(null);
          setIsLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Unable to load claim');

          setIsLoading(false);
        }
      }
    }

    loadClaimData();

    return () => {
      ignore = true;
    };
  }, [claimId]);

  async function submitClaim() {
    setIsSubmitting(true);
    setError(null);

    try {
      await apiClient.patch(`/claims/${claimId}/submit`, {});

      await loadClaim();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit claim');
    } finally {
      setIsSubmitting(false);
    }
  }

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

      <div className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-(--primary)">{claim?.title ?? 'Claim'}</h2>

          {claim && <ClaimStatusBadge status={claim.status} />}
        </div>

        <p className="text-sm text-(--secondary)">{claim?.claimNumber ?? claim?._id}</p>

        <div className="mt-4">
          <p className="text-sm text-(--tertiary)">Requested Amount</p>

          <p className="font-medium text-(--primary)">{claim?.requestedAmount ?? 0}</p>
        </div>

        {claim?.description && (
          <div className="mt-4">
            <p className="text-sm text-(--tertiary)">Description</p>

            <p className="text-(--primary)">{claim.description}</p>
          </div>
        )}

        {claim?.status === 'DRAFT' && (
          <div className="mt-4">
            <Button label="Submit Claim" isLoading={isSubmitting} onClick={submitClaim} />
          </div>
        )}
      </div>
    </div>
  );
}
