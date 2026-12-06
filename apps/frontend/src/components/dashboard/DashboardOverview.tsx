'use client';

import { useState } from 'react';
import { DashboardFilters } from './DashboardFilters';
import { DashboardData } from './DashboardData';
import { TDashboardFilter } from '@/lib';

export function DashboardOverview({ organizationId }: { organizationId: string }) {
  const [filters, setFilters] = useState<TDashboardFilter>({});

  return (
    <div className="space-y-6">
      <DashboardFilters filters={filters} onChange={setFilters} onReset={() => setFilters({})} />

      <DashboardData
        key={JSON.stringify(filters)}
        organizationId={organizationId}
        filters={filters}
      />
    </div>
  );
}
