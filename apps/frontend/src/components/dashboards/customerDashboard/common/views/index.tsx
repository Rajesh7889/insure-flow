'use client';

import { OverviewView } from './myOverview';
import { MyClaimsView } from './myClaims';
import { NewClaimView } from './newClaim';
import { ClaimDetailView } from './claimDetails';
import { TCustomerView, type TCustomerDashboardProps } from '../../main';

export function CustomerDashboardViews(props: TCustomerDashboardProps) {
  const { view, claimId } = props;

  switch (view) {
    case TCustomerView.MY_CLAIMS:
      return <MyClaimsView />;

    case TCustomerView.NEW_CLAIM:
      return <NewClaimView />;

    case TCustomerView.CLAIM_DETAILS:
      return claimId ? <ClaimDetailView claimId={claimId} /> : <MyClaimsView />;

    case TCustomerView.OVERVIEW:
    default:
      return <OverviewView />;
  }
}
