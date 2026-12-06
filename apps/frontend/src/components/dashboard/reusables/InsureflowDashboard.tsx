import type { ReactNode } from 'react';
import { TInsureFlowDashboardProps, TInsureFlowNavSection } from './types';
import { SideSection } from './SideSection';
import { OpenDrawerButton } from './OpenDrawerButton';

export function InsureFlowDashboard({
  props,
  sidebarTitle,
  sidebarDescription,
  sections,
  header,
  children,
}: {
  props: TInsureFlowDashboardProps;
  sidebarTitle: string;
  sidebarDescription: string;
  sections: TInsureFlowNavSection[];
  header: ReactNode;
  children: ReactNode;
}) {
  const { view = 'overview' } = props;

  return (
    <div className="flex min-h-200 bg-(--secondary) px-2 md:px-8">
      <SideSection
        {...props}
        title={sidebarTitle}
        description={sidebarDescription}
        sections={sections}
      />

      <OpenDrawerButton key={view} activeView={view}>
        <SideSection
          {...props}
          screen="mobile"
          title={sidebarTitle}
          description={sidebarDescription}
          sections={sections}
        />
      </OpenDrawerButton>

      <main className="w-full md:w-5/6 md:pl-4">
        <div className="my-2 md:my-6">{header}</div>

        <div className="my-2 mb-8 min-h-150 overflow-y-auto rounded-xl border border-(--tertiary) bg-(--primary) p-4 shadow-sm scrollbar-thin scrollbar-track-transparent scrollbar-thumb-sky-800 md:my-4 md:p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
