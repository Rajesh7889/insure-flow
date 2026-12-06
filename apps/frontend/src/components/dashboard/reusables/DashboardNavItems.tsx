import Link from 'next/link';
import type { TInsureFlowNavItem } from './types';

export function DashboardNavItem({ href, label, icon: Icon, isActive }: TInsureFlowNavItem) {
  return (
    <Link href={href} className="block">
      <div
        className={`group relative flex items-center gap-2.5 rounded-lg border p-2.5 pl-3 transition-all duration-200 ${
          isActive
            ? 'border-(--theme) bg-(--theme) text-white shadow-md'
            : 'border-transparent bg-(--primary) text-(--secondary-text) hover:border-(--theme)/30 hover:bg-(--theme)/5 hover:text-(--primary-text)'
        }`}
      >
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors ${
            isActive ? 'bg-white/20' : 'bg-(--tertiary)/50 group-hover:bg-(--theme)/10'
          }`}
        >
          <Icon size={14} />
        </span>

        <span className="text-xs font-semibold">{label}</span>

        {isActive && <span className="absolute right-2 h-1.5 w-1.5 rounded-full bg-white" />}
      </div>
    </Link>
  );
}
