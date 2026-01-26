import type { ReactNode } from "react";
import { useState } from "react";
import { Bell, ChevronDown, Menu, X } from "lucide-react";
import Sidebar from "./Sidebar";
import SearchInput from "../ui/SearchInput";
import getImageSrc from "../../../utils/getImageSrc";

type SidebarItem = {
  id: string;
  label: string;
  icon: ReactNode;
};

interface AdminLayoutProps {
  children: ReactNode;
  username: string;
  activeTab: string;
  onTabChange: (tab: string) => void;
  navItems: SidebarItem[];
}

export default function AdminLayout({
  children,
  username,
  activeTab,
  onTabChange,
  navItems,
}: AdminLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="absolute inset-0">
        <img
          src={getImageSrc(undefined, "/fonBody.jpg")}
          className="h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-slate-900/80 to-slate-950/80" />
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-cyan-500/20 blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-indigo-500/20 blur-[170px]" />
      </div>

      {mobileOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-slate-950/70 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 shadow-[0_40px_120px_rgba(0,0,0,0.6)] backdrop-blur-xl">
          <div className="relative grid min-h-[calc(100vh-3rem)] lg:grid-cols-[260px_1fr]">
            <Sidebar
              activeTab={activeTab}
              navItems={navItems}
              onTabChange={onTabChange}
              username={username}
              mobileOpen={mobileOpen}
              onClose={() => setMobileOpen(false)}
            />

            <div className="flex min-h-full flex-col">
              <header className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
                <div className="flex flex-1 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMobileOpen((open) => !open)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-white/20 hover:bg-white/10 lg:hidden"
                  >
                    {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                  </button>
                  <SearchInput className="flex flex-1 max-w-md" placeholder="Search dashboard" />
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-white/20 hover:bg-white/10"
                  >
                    <Bell className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 transition hover:border-white/20 hover:bg-white/10"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-500 text-slate-950">
                      {username?.[0]?.toUpperCase() || "A"}
                    </span>
                    <span className="hidden sm:inline">{username || "Admin"}</span>
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  </button>
                </div>
              </header>

              <div className="flex-1 px-5 pb-6 pt-5">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
