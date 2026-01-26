export type Tab = "Profile" | "Account" | "Admin Access";

interface SidebarProps {
  active: Tab;
  setActive: (v: Tab) => void;
}

export default function SettingsSidebar({ active, setActive }: SidebarProps) {
  const tabs: Tab[] = ["Profile", "Account", "Admin Access"];

  return (
    <aside className="w-full rounded-3xl border border-white/10 bg-slate-900/70 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl md:w-72">
      <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400/90">
        Settings
      </p>
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3 md:grid-cols-1">
        {tabs.map((t) => {
          const isActive = active === t;
          return (
            <button
              key={t}
              onClick={() => setActive(t)}
              aria-pressed={isActive}
              className={[
                "w-full rounded-2xl px-4 py-3 text-left text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40",
                isActive
                  ? "border border-cyan-300/30 bg-cyan-400/15 text-white shadow-inner shadow-cyan-500/10"
                  : "border border-transparent text-slate-300 hover:border-white/10 hover:bg-white/5 hover:text-white",
              ].join(" ")}
            >
              {t}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
