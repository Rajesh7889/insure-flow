import { FileText, LayoutDashboard, ListChecks, ShieldCheck, Workflow } from 'lucide-react';
import { DashboardHeader, DashboardOverview, InsureFlowDashboard } from '@/components';

export type TDashboardProps = {
  organizationId: string;
  view?: string;
};
export function Dashboard(props: TDashboardProps) {
  const { organizationId, view } = props;
  return (
    <InsureFlowDashboard
      props={{
        organizationId: props.organizationId,
        domain: 'dashboard',
        view: 'overview',
      }}
      sidebarTitle="InsureFlow"
      sidebarDescription="Insurance claims, approvals and workflows."
      sections={[
        {
          title: 'Overview',
          items: [
            {
              icon: LayoutDashboard,
              label: 'Dashboard',
              href: `/dashboard?organizationId=${organizationId}&view=overview`,
              isActive: view === 'overview',
            },
          ],
        },
        {
          title: 'Insurance',
          items: [
            {
              icon: ShieldCheck,
              label: 'Products',
              href: `/insurance-products?organizationId=${organizationId}&view=list`,
              isActive: false,
            },
            {
              icon: FileText,
              label: 'Claim Forms',
              href: `/forms?organizationId=${organizationId}&view=list`,
              isActive: false,
            },
            {
              icon: Workflow,
              label: 'Workflows',
              href: `/workflows?organizationId=${organizationId}&view=list`,
              isActive: false,
            },
          ],
        },
        {
          title: 'Claims',
          items: [
            {
              icon: ListChecks,
              label: 'All Claims',
              href: `/claims?organizationId=${organizationId}&view=list`,
              isActive: false,
            },
          ],
        },
      ]}
      header={
        <DashboardHeader
          badge="Claims Control Center"
          title="Insurance Claims Overview"
          description="Monitor claim volume, approvals, processing performance and approaching deadlines across insurance products."
        />
      }
    >
      <DashboardOverview organizationId={organizationId} />
    </InsureFlowDashboard>
  );
}
