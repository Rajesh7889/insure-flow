'use client';

import { AssignedClaimsView } from './assignedClaims';
import { ClaimReviewView } from './cliamDetails';
import { TClaimsOfficerView, type TClaimsOfficerDashboardProps } from '../../main';

export function OfficerDashboardViews(props: TClaimsOfficerDashboardProps) {
  const { view, claimId } = props;

  switch (view) {
    case TClaimsOfficerView.ASSIGNED_CLAIMS:
      return <AssignedClaimsView />;

    case TClaimsOfficerView.CLAIM_DETAILS:
      return claimId ? <ClaimReviewView claimId={claimId} /> : <AssignedClaimsView />;

    case TClaimsOfficerView.OVERVIEW:
    default:
      return <AssignedClaimsView />;
  }
}
