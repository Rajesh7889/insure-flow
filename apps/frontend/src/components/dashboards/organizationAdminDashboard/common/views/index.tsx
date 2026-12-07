'use client';

import { InsuranceProductsView } from './insuranceProducts';
import { ClaimFormsView } from './claimForms';
import { FormBuilderView } from './formBuilder';
import { WorkflowsView } from './workflows';
import { WorkflowBuilderView } from './workflowBuilder';
import { ClaimsView } from './allClaims';
import { TOrganizationAdminView, type TOrganizationAdminDashboardProps } from '../../main';

export function OrganizationAdminDashboardViews(props: TOrganizationAdminDashboardProps) {
  const { view } = props;

  switch (view) {
    case TOrganizationAdminView.INSURANCE_PRODUCTS:
      return <InsuranceProductsView />;

    case TOrganizationAdminView.CLAIM_FORMS:
      return <ClaimFormsView />;

    case TOrganizationAdminView.FORM_BUILDER:
      return <FormBuilderView />;

    case TOrganizationAdminView.WORKFLOWS:
      return <WorkflowsView />;

    case TOrganizationAdminView.WORKFLOW_BUILDER:
      return <WorkflowBuilderView />;

    case TOrganizationAdminView.CLAIMS:
      return <ClaimsView />;

    case TOrganizationAdminView.OVERVIEW:
    default:
      return <ClaimsView />;
  }
}
