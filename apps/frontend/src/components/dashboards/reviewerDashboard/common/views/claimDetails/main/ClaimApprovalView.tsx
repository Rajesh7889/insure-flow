'use client';

import { useEffect, useState } from 'react';
import apiClient from '@/lib/api-client';
import { Button } from '@/components';
import { ClaimStatusBadge } from '@/components/dashboards/customerDashboard/common/views/myClaims';

type TClaim = {
  _id: string;
  claimNumber?: string;
  title?: string;
  description?: string;
  requestedAmount?: number;
  status: string;
};

type TClaimApprovalViewProps = {
  claimId: string;
};

export function ClaimApprovalView({ claimId }: TClaimApprovalViewProps) {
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

  async function makeDecision(decision: 'APPROVED' | 'REJECTED' | 'ESCALATED') {
    setIsActionLoading(true);
    setError(null);

    try {
      await apiClient.patch(`/claims/${claimId}/decision`, {
        decision,
        comment,
      });

      const response = await apiClient.get(`/claims/${claimId}`);

      setClaim(response.data.data);
      setComment('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update claim decision');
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

  return (
    <div className="space-y-6">
      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      <div className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-(--primary)">{claim?.title ?? 'Claim Approval'}</h2>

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
      </div>

      <div className="rounded-xl border border-(--secondary) bg-(--primary) p-4">
        <h3 className="font-semibold text-(--primary)">Approval Decision</h3>

        <textarea
          className="textarea textarea-bordered mt-3 w-full"
          placeholder="Add approval or rejection comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />

        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            label="Approve"
            isLoading={isActionLoading}
            onClick={() => makeDecision('APPROVED')}
          />

          <Button
            label="Reject"
            variant="error"
            isLoading={isActionLoading}
            onClick={() => makeDecision('REJECTED')}
          />

          <Button
            label="Escalate"
            variant="outline"
            isLoading={isActionLoading}
            onClick={() => makeDecision('ESCALATED')}
          />
        </div>
      </div>
    </div>
  );
}
