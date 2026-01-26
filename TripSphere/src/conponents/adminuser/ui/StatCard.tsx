import type { ReactNode } from "react";

type StatCardProps = {
  label: string;
  value: string | number;
  icon: ReactNode;
  accent: string;
  helper?: string;
};

export default function StatCard({
  label,
  value,
  icon,
  accent,
  helper,
}: StatCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.35)] transition-all hover:-translate-y-1 hover:border-white/20 hover:bg-white/10">
      <div
        className={[
          "absolute -right-12 -top-12 h-28 w-28 rounded-full blur-2xl opacity-70",
          accent,
        ].join(" ")}
      />
      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300/70">
            {label}
          </p>
          <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
          {helper ? (
            <p className="mt-1 text-xs text-slate-300/70">{helper}</p>
          ) : null}
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-slate-950/50 text-white shadow-lg shadow-black/30">
          {icon}
        </div>
      </div>
    </div>
  );
}
