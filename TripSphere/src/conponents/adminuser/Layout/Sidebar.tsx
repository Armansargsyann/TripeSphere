import type { ReactNode } from "react";
import { LogOut } from "lucide-react";
import NavItem from "../ui/NavItem";

type SidebarItem = {
  id: string;
  label: string;
  icon: ReactNode;
};

interface SidebarProps {
  activeTab: string;
  navItems: SidebarItem[];
  onTabChange: (tab: string) => void;
  username: string;
  mobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  activeTab,
  navItems,
  onTabChange,
  username,
  mobileOpen,
  onClose,
}: SidebarProps) {
  return (
    <aside
      className={[
        "fixed inset-y-0 left-0 z-40 w-64 border-r border-white/10 bg-slate-900/70 backdrop-blur-2xl transition-transform duration-300 lg:relative lg:translate-x-0",
        mobileOpen ? "translate-x-0" : "-translate-x-full",
      ].join(" ")}
    >
      <div className="flex h-full flex-col px-5 py-6">
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/40">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-500 text-lg font-bold text-slate-950 shadow-lg shadow-cyan-500/30">
            {username?.[0]?.toUpperCase() || "A"}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">TripSphere</p>
            <p className="text-xs text-slate-400">Admin Console</p>
          </div>
        </div>

        <nav className="mt-8 flex-1 space-y-2">
          {navItems.map((item) => (
            <NavItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={activeTab === item.id}
              onClick={() => {
                onTabChange(item.id);
                onClose();
              }}
            />
          ))}
        </nav>

        <button
          type="button"
          className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-200/80 transition hover:border-white/20 hover:bg-white/10"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-slate-950/40">
              <LogOut className="h-4 w-4 text-slate-300" />
            </span>
            Log out
          </span>
        </button>
      </div>
    </aside>
  );
}
