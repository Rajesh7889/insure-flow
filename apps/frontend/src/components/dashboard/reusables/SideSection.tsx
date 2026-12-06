import { ShieldCheck } from 'lucide-react';
import { TInsureFlowDashboardProps, TInsureFlowNavSection } from './types';
import { DashboardNavItem } from './DashboardNavItems';

export function SideSection({
  title,
  description,
  sections,
  screen = 'desktop',
}: TInsureFlowDashboardProps & {
  title: string;
  description: string;
  sections: TInsureFlowNavSection[];
}) {
  return (
    <aside
      className={`shrink-0 border-r border-(--tertiary) bg-(--secondary) ${
        screen === 'desktop' ? 'hidden w-1/6 md:block' : 'w-full'
      }`}
    >
      <div className="flex flex-col items-center justify-center p-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-(--theme) to-(--theme)/70 text-white shadow-lg">
          <ShieldCheck className="h-5 w-5" />
        </div>

        <h2 className="mt-3 px-1 text-center font-bold text-[--primary-text]">{title}</h2>

        <p className="mt-1 px-1 text-center text-[11px] leading-relaxed text-[--secondary-text]">
          {description}
        </p>
      </div>

      <nav className="mt-8 h-[550px] w-full overflow-auto pl-3 pr-1 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-sky-800">
        {sections.map((section, sectionIndex) => (
          <div key={section.title ?? sectionIndex} className="mb-5">
            {section.title && (
              <h4 className="mb-2 px-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[--secondary-text]">
                {section.title}
              </h4>
            )}

            <div className="space-y-1">
              {section.items.map((item) => (
                <DashboardNavItem key={item.href} {...item} />
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
