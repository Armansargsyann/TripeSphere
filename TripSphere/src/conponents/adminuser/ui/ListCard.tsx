import type { ReactNode } from "react";

type ListCardProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
};

export default function ListCard({ title, subtitle, action, children }: ListCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_18px_55px_rgba(0,0,0,0.35)]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-white">{title}</p>
          {subtitle ? (
            <p className="text-xs text-slate-300/70">{subtitle}</p>
          ) : null}
        </div>
        {action}
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
