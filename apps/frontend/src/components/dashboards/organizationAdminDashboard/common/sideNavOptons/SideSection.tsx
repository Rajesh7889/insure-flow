'use client';

import { Building2 } from 'lucide-react';
import { OrganizationAdminSideNavs } from './NavOptions';
import type { TOrganizationAdminDashboardProps } from '../../main';

export function OrganizationAdminSideSection(props: TOrganizationAdminDashboardProps) {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-(--secondary) bg-(--primary) p-4 md:block">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--theme) text-(--primary)">
          <Building2 className="h-5 w-5" />
        </div>

        <div>
          <h2 className="font-bold text-(--primary)">InsureFlow</h2>

          <p className="text-xs text-(--tertiary)">Organization Admin</p>
        </div>
      </div>

      <OrganizationAdminSideNavs {...props} />
    </aside>
  );
}
