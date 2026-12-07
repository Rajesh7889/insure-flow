'use client';

import { useEffect, useState } from 'react';
import apiClient from '@/lib/api-client';
import { Button } from '@/components';
import { ClaimStatusBadge } from '../../myClaims/common/ClaimStatusBadge';

type TClaim = {
  _id: string;
  amount: number;
  approvedAmount: number;
  status: string;
  formData: {
    incidentDate?: string;
    estimatedAmount?: number;
    description?: string;
  };
};

type TClaimDetailViewProps = {
  claimId: string;
};

export function ClaimDetailView({ claimId }: TClaimDetailViewProps) {
  const [claim, setClaim] = useState<TClaim | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadClaim() {
      try {
        const response = await apiClient.get(`/claims/${claimId}`);

        if (!ignore) {
          setClaim(response.data.data);
          setIsLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Unable to load claim');

          setIsLoading(false);
        }
      }
    }

    loadClaim();

    return () => {
      ignore = true;
    };
  }, [claimId]);

  async function submitClaim() {
    setIsSubmitting(true);
    setError(null);

    try {
      await apiClient.post(`/claims/${claimId}/submit`, {});

      const response = await apiClient.get(`/claims/${claimId}`);

      setClaim(response.data.data);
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

      <div className="rounded-md border border-(--secondary) bg-(--primary) p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-100">Insurance Claim</h2>

          {claim && <ClaimStatusBadge status={claim.status} />}
        </div>

        <p className="text-sm text-gray-300">{claim?._id}</p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Claim Amount</p>

            <p className="font-medium text-gray-100">{claim?.amount ?? 0}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Approved Amount</p>

            <p className="font-medium text-gray-100">{claim?.approvedAmount ?? 0}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Incident Date</p>

            <p className="text-gray-100">{claim?.formData?.incidentDate ?? '-'}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Estimated Amount</p>

            <p className="text-gray-100">{claim?.formData?.estimatedAmount ?? 0}</p>
          </div>
        </div>

        {claim?.formData?.description && (
          <div className="mt-4">
            <p className="text-sm text-gray-500">Description</p>

            <p className="text-gray-100">{claim.formData.description}</p>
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
