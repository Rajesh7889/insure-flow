import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  IndianRupee,
  ListChecks,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { StatCard, QuickAction } from '../dashboard';

export function DashboardOverview({ organizationId }: { organizationId: string }) {
  const basePath = `/dashboard?organizationId=${organizationId}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          href={`${basePath}&view=overview`}
          icon={<ListChecks className="h-4 w-4" />}
          label="Total Claims"
          value="0"
          description="All claims in the organization"
          accent="from-sky-500/10 to-sky-500/5"
          iconBg="bg-sky-500/10 text-sky-600"
        />

        <StatCard
          href={`${basePath}&view=overview`}
          icon={<Clock className="h-4 w-4" />}
          label="Pending Claims"
          value="0"
          description="Claims awaiting action"
          accent="from-amber-500/10 to-amber-500/5"
          iconBg="bg-amber-500/10 text-amber-600"
        />

        <StatCard
          href={`${basePath}&view=overview`}
          icon={<CheckCircle2 className="h-4 w-4" />}
          label="Approved Claims"
          value="0"
          description="Successfully approved claims"
          accent="from-emerald-500/10 to-emerald-500/5"
          iconBg="bg-emerald-500/10 text-emerald-600"
        />

        <StatCard
          href={`${basePath}&view=overview`}
          icon={<XCircle className="h-4 w-4" />}
          label="Rejected Claims"
          value="0"
          description="Claims rejected during review"
          accent="from-rose-500/10 to-rose-500/5"
          iconBg="bg-rose-500/10 text-rose-600"
        />

        <StatCard
          href={`${basePath}&view=overview`}
          icon={<IndianRupee className="h-4 w-4" />}
          label="Requested Amount"
          value="₹0"
          description="Total amount requested"
          accent="from-violet-500/10 to-violet-500/5"
          iconBg="bg-violet-500/10 text-violet-600"
        />

        <StatCard
          href={`${basePath}&view=overview`}
          icon={<ShieldCheck className="h-4 w-4" />}
          label="Approved Amount"
          value="₹0"
          description="Total approved payout"
          highlight
          accent="from-(--theme)/15 to-(--theme)/5"
          iconBg="bg-(--theme)/10 text-(--theme)"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-(--tertiary) bg-(--secondary) shadow-sm">
        <div className="flex flex-col gap-5 p-5 md:flex-row md:items-center md:justify-between md:p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-(--theme)/10 text-(--theme)">
              <AlertTriangle className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-sm font-bold text-[--primary-text]">Processing Deadlines</h3>

              <p className="mt-0.5 text-xs text-[--secondary-text]">
                Claims approaching their configured SLA deadline
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[--secondary-text]">
                Approaching
              </p>

              <p className="mt-1 text-lg font-bold text-[--primary-text]">0</p>
            </div>

            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[--secondary-text]">
                Average Time
              </p>

              <p className="mt-1 text-lg font-bold text-[--primary-text]">N/A</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-(--tertiary) bg-(--secondary) p-5 shadow-sm md:p-6">
        <h3 className="text-sm font-bold text-[--primary-text]">Quick Actions</h3>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <QuickAction
            href="/insurance-products?view=create"
            title="Create Insurance Product"
            description="Configure a new insurance offering"
          />

          <QuickAction
            href="/forms?view=builder"
            title="Build Claim Form"
            description="Create a dynamic claim form"
          />

          <QuickAction
            href="/workflows?view=builder"
            title="Create Workflow"
            description="Configure an approval workflow"
          />

          <QuickAction
            href="/claims?view=list"
            title="Review Claims"
            description="Manage submitted insurance claims"
          />

          <QuickAction
            href="/reports?view=overview"
            title="View Reports"
            description="Analyze claims and approval performance"
          />

          <QuickAction
            href="/claims?view=list"
            title="Approaching Deadlines"
            description="Review claims nearing SLA deadlines"
          />
        </div>
      </div>
    </div>
  );
}
