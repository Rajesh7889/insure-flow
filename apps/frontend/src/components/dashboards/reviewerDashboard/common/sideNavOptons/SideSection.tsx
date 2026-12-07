'use client';

import { ShieldCheck } from 'lucide-react';
import { ReviewerSideNavs } from './NavOptions';
import type { TReviewerDashboardProps } from '../../main';

export function ReviewerSideSection(props: TReviewerDashboardProps) {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-(--secondary) bg-(--primary) p-4 md:block">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--theme) text-(--primary)">
          <ShieldCheck className="h-5 w-5" />
        </div>

        <div>
          <h2 className="font-bold text-(--primary)">InsureFlow</h2>

          <p className="text-xs text-(--tertiary)">Reviewer Portal</p>
        </div>
      </div>

      <ReviewerSideNavs {...props} />
    </aside>
  );
}
