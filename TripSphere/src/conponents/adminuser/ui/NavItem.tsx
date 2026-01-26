import type { ReactNode } from "react";

type NavItemProps = {
  icon: ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
};

export default function NavItem({ icon, label, active, onClick }: NavItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "group flex w-full items-center justify-between rounded-2xl border px-4 py-2.5 text-sm transition-all",
        active
          ? "border-white/20 bg-gradient-to-r from-cyan-400/30 via-indigo-500/20 to-purple-500/25 text-white shadow-[0_12px_40px_rgba(56,189,248,0.25)]"
          : "border-white/5 bg-white/5 text-slate-200/80 hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/10",
      ].join(" ")}
    >
      <span className="flex items-center gap-3">
        <span
          className={[
            "flex h-8 w-8 items-center justify-center rounded-xl border text-white",
            active
              ? "border-white/20 bg-white/10"
              : "border-white/10 bg-slate-950/40 group-hover:border-white/20",
          ].join(" ")}
        >
          {icon}
        </span>
        <span className={active ? "font-semibold" : "font-medium"}>{label}</span>
      </span>
      {active ? <span className="h-2 w-2 rounded-full bg-cyan-300" /> : null}
    </button>
  );
}
