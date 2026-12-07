'use client';

import { AssignedClaimsView } from './assignedClaims';
import { ClaimReviewView } from './claimDetails';
import { TClaimsOfficerView, type TClaimsOfficerDashboardProps } from '../types';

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
