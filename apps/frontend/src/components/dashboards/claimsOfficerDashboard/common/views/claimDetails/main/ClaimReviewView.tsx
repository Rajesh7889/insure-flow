'use client';

import { useEffect, useState } from 'react';
import apiClient from '@/lib/api-client';
import { Button } from '@/components';
import { ClaimStatusBadge } from '@/components/dashboards/customerDashboard/common/views/myClaims';

type TClaim = {
  _id: string;
  amount: number;
  approvedAmount: number;
  status: string;
  currentStageId?: string;
  formData: {
    incidentDate?: string;
    estimatedAmount?: number;
    description?: string;
  };
};

type TClaimReviewViewProps = {
  claimId: string;
};

export function ClaimReviewView({ claimId }: TClaimReviewViewProps) {
  const [claim, setClaim] = useState<TClaim | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [comment, setComment] = useState('');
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

  async function performAction(action: 'REQUEST_INFORMATION' | 'APPROVE') {
    setIsActionLoading(true);
    setError(null);

    try {
      await apiClient.post(`/claims/${claimId}/actions`, {
        action,
        comment: comment || undefined,
        requestedInformation: action === 'REQUEST_INFORMATION' ? comment || undefined : undefined,
      });

      const response = await apiClient.get(`/claims/${claimId}`);

      setClaim(response.data.data);
      setComment('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update claim');
    } finally {
      setIsActionLoading(false);
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center p-10">
        <span className="loading loading-spinner loading-lg" />
      </div>
    );
  }

  const canTakeAction = claim?.status === 'UNDER_REVIEW';

  return (
    <div className="space-y-6">
      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      <div className="rounded-md border border-(--secondary) bg-(--primary) p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-100">Claim Review</h2>

          {claim && <ClaimStatusBadge status={claim.status} />}
        </div>

        <p className="text-sm text-gray-300">{claim?._id}</p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Claim Amount</p>

            <p className="font-medium text-gray-100">{claim?.amount ?? 0}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Current Stage</p>

            <p className="text-gray-100">{claim?.currentStageId ?? '-'}</p>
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
      </div>

      {canTakeAction ? (
        <div className="rounded-md border border-(--secondary) bg-(--primary) p-4">
          <h3 className="font-semibold text-gray-100">Officer Action</h3>

          <textarea
            className="textarea textarea-bordered mt-3 w-full bg-gray-800 text-gray-100"
            placeholder="Add review comment or information request"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
          />

          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              label="Request Information"
              variant="outline"
              isLoading={isActionLoading}
              onClick={() => performAction('REQUEST_INFORMATION')}
            />

            <Button
              label="Forward for Approval"
              isLoading={isActionLoading}
              onClick={() => performAction('APPROVE')}
            />
          </div>
        </div>
      ) : (
        <div className="alert alert-info">
          <span>This claim is not currently awaiting officer action.</span>
        </div>
      )}
    </div>
  );
}
