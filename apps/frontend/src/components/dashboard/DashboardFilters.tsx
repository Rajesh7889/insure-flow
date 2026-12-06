'use client';

import { Filter, RotateCcw } from 'lucide-react';
import type { TDashboardFilter } from '@/lib';

const claimStatuses = [
  'DRAFT',
  'SUBMITTED',
  'UNDER_REVIEW',
  'AWAITING_INFORMATION',
  'APPROVED',
  'REJECTED',
  'CANCELLED',
];

export function DashboardFilters({
  filters,
  onChange,
  onReset,
}: {
  filters: TDashboardFilter;
  onChange: (filters: TDashboardFilter) => void;
  onReset: () => void;
}) {
  return (
    <div className="rounded-2xl border border-(--tertiary) bg-(--secondary) p-4 shadow-sm md:p-5">
      <div className="flex items-center gap-2">
        <Filter className="h-4 w-4 text-(--theme)" />

        <h3 className="text-sm font-bold text-(--primary-text)">Filters</h3>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        <label className="form-control">
          <span className="label-text mb-1 block text-[10px] font-bold uppercase tracking-wider text-(--secondary-text)">
            From date
          </span>

          <input
            type="date"
            className="input input-bordered w-full bg-(--primary) text-(--primary-text)"
            value={filters.fromDate ?? ''}
            onChange={(event) =>
              onChange({
                ...filters,
                fromDate: event.target.value || undefined,
              })
            }
          />
        </label>

        <label className="form-control">
          <span className="label-text mb-1 block text-[10px] font-bold uppercase tracking-wider text-(--secondary-text)">
            To date
          </span>

          <input
            type="date"
            className="input input-bordered w-full bg-(--primary) text-(--primary-text)"
            value={filters.toDate ?? ''}
            onChange={(event) =>
              onChange({
                ...filters,
                toDate: event.target.value || undefined,
              })
            }
          />
        </label>

        <label className="form-control">
          <span className="label-text mb-1 block text-[10px] font-bold uppercase tracking-wider text-(--secondary-text)">
            Status
          </span>

          <select
            className="select select-bordered w-full bg-(--primary) text-(--primary-text)"
            value={filters.status ?? ''}
            onChange={(event) =>
              onChange({
                ...filters,
                status: event.target.value || undefined,
              })
            }
          >
            <option value="">All statuses</option>

            {claimStatuses.map((status) => (
              <option key={status} value={status}>
                {status.replaceAll('_', ' ')}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-end">
          <button
            type="button"
            onClick={onReset}
            className="btn btn-outline w-full border-(--theme) text-(--theme) hover:bg-(--theme) hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
            Reset filters
          </button>
        </div>
      </div>
    </div>
  );
}
