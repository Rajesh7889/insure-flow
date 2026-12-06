'use client';

import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  IndianRupee,
  ListChecks,
  ShieldCheck,
  XCircle,
} from 'lucide-react';

import {
  getClaimVolumeByProduct,
  getDashboardSummary,
  type TClaimVolumeByProduct,
  type TDashboardFilter,
  type TDashboardSummary,
} from '@/lib/api/dashboard-api';

import { StatCard, QuickAction } from './reusables';

export function DashboardData({
  organizationId,
  filters,
}: {
  organizationId: string;
  filters: TDashboardFilter;
}) {
  const [summary, setSummary] = useState<TDashboardSummary | null>(null);

  const [productReport, setProductReport] = useState<TClaimVolumeByProduct[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadDashboard() {
      try {
        const [summaryResponse, productResponse] = await Promise.all([
          getDashboardSummary(filters),
          getClaimVolumeByProduct(filters),
        ]);

        if (ignore) {
          return;
        }

        setSummary(summaryResponse);
        setProductReport(productResponse);
        setIsLoading(false);
      } catch {
        if (ignore) {
          return;
        }

        setError('Unable to load dashboard data. Please try again.');
        setIsLoading(false);
      }
    }

    void loadDashboard();

    return () => {
      ignore = true;
    };
  }, [filters]);

  const basePath = `/dashboard?organizationId=${organizationId}`;

  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-(--theme)" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error">
        <span>{error}</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          href={`${basePath}&view=overview`}
          icon={<ListChecks className="h-4 w-4" />}
          label="Total Claims"
          value={(summary?.totalClaims ?? 0).toLocaleString()}
          description="All claims in the organization"
          accent="from-sky-500/10 to-sky-500/5"
          iconBg="bg-sky-500/10 text-sky-600"
        />

        <StatCard
          href={`${basePath}&view=overview`}
          icon={<Clock className="h-4 w-4" />}
          label="Pending Claims"
          value={(summary?.pendingClaims ?? 0).toLocaleString()}
          description="Claims awaiting action"
          accent="from-amber-500/10 to-amber-500/5"
          iconBg="bg-amber-500/10 text-amber-600"
        />

        <StatCard
          href={`${basePath}&view=overview`}
          icon={<CheckCircle2 className="h-4 w-4" />}
          label="Approved Claims"
          value={(summary?.approvedClaims ?? 0).toLocaleString()}
          description="Successfully approved claims"
          accent="from-emerald-500/10 to-emerald-500/5"
          iconBg="bg-emerald-500/10 text-emerald-600"
        />

        <StatCard
          href={`${basePath}&view=overview`}
          icon={<XCircle className="h-4 w-4" />}
          label="Rejected Claims"
          value={(summary?.rejectedClaims ?? 0).toLocaleString()}
          description="Claims rejected during review"
          accent="from-rose-500/10 to-rose-500/5"
          iconBg="bg-rose-500/10 text-rose-600"
        />

        <StatCard
          href={`${basePath}&view=overview`}
          icon={<IndianRupee className="h-4 w-4" />}
          label="Requested Amount"
          value={`₹${(summary?.requestedAmount ?? 0).toLocaleString()}`}
          description="Total amount requested"
          accent="from-violet-500/10 to-violet-500/5"
          iconBg="bg-violet-500/10 text-violet-600"
        />

        <StatCard
          href={`${basePath}&view=overview`}
          icon={<ShieldCheck className="h-4 w-4" />}
          label="Approved Amount"
          value={`₹${(summary?.approvedAmount ?? 0).toLocaleString()}`}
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
              <h3 className="text-sm font-bold text-(--primary-text)">Processing Performance</h3>

              <p className="mt-0.5 text-xs text-(--secondary-text)">
                Claims approaching deadlines and average approval time
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-(--secondary-text)">
                Approaching deadline
              </p>

              <p className="mt-1 text-lg font-bold text-(--primary-text)">
                {(summary?.claimsApproachingDeadline ?? 0).toLocaleString()}
              </p>
            </div>

            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-(--secondary-text)">
                Average processing time
              </p>

              <p className="mt-1 text-lg font-bold text-(--primary-text)">
                {summary?.averageProcessingTimeInHours
                  ? `${summary.averageProcessingTimeInHours.toFixed(2)} hrs`
                  : 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-(--tertiary) bg-(--secondary) shadow-sm">
        <div className="p-5 md:p-6">
          <h3 className="text-sm font-bold text-(--primary-text)">
            Claim Volume by Insurance Product
          </h3>

          <div className="mt-4 overflow-x-auto">
            <table className="table">
              <thead>
                <tr className="border-(--tertiary)">
                  <th className="text-(--secondary-text)">Product</th>
                  <th className="text-(--secondary-text)">Claims</th>
                  <th className="text-(--secondary-text)">Approved</th>
                  <th className="text-(--secondary-text)">Rejected</th>
                  <th className="text-(--secondary-text)">Approval rate</th>
                  <th className="text-(--secondary-text)">Requested</th>
                  <th className="text-(--secondary-text)">Approved amount</th>
                </tr>
              </thead>

              <tbody>
                {productReport.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-sm text-(--secondary-text)">
                      No claim data available for the selected filters.
                    </td>
                  </tr>
                ) : (
                  productReport.map((product) => (
                    <tr key={product.productId} className="border-(--tertiary)">
                      <td className="font-semibold text-(--primary-text)">{product.productName}</td>

                      <td>{product.totalClaims}</td>
                      <td>{product.approvedClaims}</td>
                      <td>{product.rejectedClaims}</td>
                      <td>{product.approvalRate}%</td>
                      <td>₹{product.totalRequestedAmount.toLocaleString()}</td>
                      <td>₹{product.totalApprovedAmount.toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-(--tertiary) bg-(--secondary) p-5 shadow-sm md:p-6">
        <h3 className="text-sm font-bold text-(--primary-text)">Quick Actions</h3>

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
