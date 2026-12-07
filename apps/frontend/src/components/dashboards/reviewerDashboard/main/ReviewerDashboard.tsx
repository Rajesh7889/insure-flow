'use client';

import {
  ReviewerHeader,
  ReviewerSideSection,
  ReviewerDashboardViews,
  TReviewerDashboardProps,
} from '../common';

export function ReviewerDashboard(props: TReviewerDashboardProps) {
  return (
    <div className="flex min-h-screen bg-(--secondary)">
      <ReviewerSideSection {...props} />

      <main className="w-full space-y-4 p-4 md:p-6">
        <ReviewerHeader {...props} />

        <div className="min-h-[600px] rounded-md bg-(--primary) p-4 shadow-sm md:p-6">
          <ReviewerDashboardViews {...props} />
        </div>
      </main>
    </div>
  );
}
