import { Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';

export function DashboardHeader({
  badge,
  title,
  description,
  action,
}: {
  badge: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden rounded-2xl border border-(--tertiary) bg-gradient-to-br from-(--theme) via-(--theme)/90 to-(--theme)/70 p-6 shadow-lg md:p-8">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

      <div className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-white/5 blur-3xl" />

      <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-(10px) font-bold uppercase tracking-widest text-white backdrop-blur">
            <Sparkles className="h-3 w-3" />

            {badge}
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">{title}</h1>

          <p className="max-w-xl text-sm leading-relaxed text-white/80">{description}</p>
        </div>

        {action}
      </div>
    </header>
  );
}
