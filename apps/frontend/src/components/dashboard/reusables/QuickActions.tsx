import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function QuickAction({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between rounded-xl border border-(--tertiary) bg-(--primary) p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-(--theme)/40 hover:shadow-md"
    >
      <div>
        <h4 className="text-xs font-bold text-[--primary-text]">{title}</h4>

        <p className="mt-0.5 text-[11px] text-[--secondary-text]">{description}</p>
      </div>

      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-(--tertiary)/50 text-[--secondary-text] transition-all duration-200 group-hover:bg-(--theme) group-hover:text-white">
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </Link>
  );
}
