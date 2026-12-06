import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

export function StatCard({
  href,
  icon,
  label,
  value,
  description,
  highlight = false,
  accent,
  iconBg,
}: {
  href?: string;
  icon: ReactNode;
  label: string;
  value: string | number;
  description: string;
  highlight?: boolean;
  accent: string;
  iconBg: string;
}) {
  const content = (
    <div
      className={`group relative h-full overflow-hidden rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
        highlight
          ? 'border-(--theme)/40 bg-gradient-to-br from-(--theme)/10 to-transparent'
          : 'border-(--tertiary) bg-(--secondary)'
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
      />

      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${iconBg}`}>
            {icon}
          </span>

          <p className="text-[10px] font-bold uppercase tracking-wider text-[--secondary-text]">
            {label}
          </p>
        </div>

        {href && (
          <ArrowUpRight className="h-4 w-4 text-[--secondary-text] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--theme)" />
        )}
      </div>

      <p className="relative mt-4 text-2xl font-extrabold tracking-tight text-[--primary-text]">
        {value}
      </p>

      <p className="relative mt-1 text-[11px] text-[--secondary-text]">{description}</p>
    </div>
  );

  if (!href) {
    return content;
  }

  return (
    <Link href={href} className="block h-full">
      {content}
    </Link>
  );
}
