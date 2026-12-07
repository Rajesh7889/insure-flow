'use client';

import { ShieldCheck } from 'lucide-react';
import { SuperAdminSideNavs } from './NavOptions';
import type { TSuperAdminDashboardProps } from '../../main';

export function SuperAdminSideSection(props: TSuperAdminDashboardProps) {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-(--secondary) bg-(--primary) p-4 md:block">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--theme) text-(--primary)">
          <ShieldCheck className="h-5 w-5" />
        </div>

        <div>
          <h2 className="font-bold text-(--primary)">InsureFlow</h2>

          <p className="text-xs text-(--tertiary)">Super Admin</p>
        </div>
      </div>

      <SuperAdminSideNavs {...props} />
    </aside>
  );
}
