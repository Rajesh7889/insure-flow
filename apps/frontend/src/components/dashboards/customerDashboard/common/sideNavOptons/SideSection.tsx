import { ShieldCheck } from 'lucide-react';
import { SideNavs } from './NavOptions';
import type { TCustomerDashboardProps } from '../../main';

export function SideSection(props: TCustomerDashboardProps) {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-base-300 bg-base-100 p-4 md:block">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-content">
          <ShieldCheck className="h-5 w-5" />
        </div>

        <div>
          <h2 className="font-bold">InsureFlow</h2>
          <p className="text-xs text-base-content/60">Customer Portal</p>
        </div>
      </div>

      <SideNavs {...props} />
    </aside>
  );
}
