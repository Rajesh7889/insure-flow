import { OverviewMetrics } from '../common';

export function OverviewView() {
  return (
    <div className="space-y-6">
      <OverviewMetrics />

      <div className="rounded-xl border border-base-300 bg-base-100 p-4">
        <h2 className="font-semibold">Recent Activity</h2>

        <p className="text-sm text-base-content/70">
          Your recent claim updates and workflow activity will appear here.
        </p>
      </div>
    </div>
  );
}
