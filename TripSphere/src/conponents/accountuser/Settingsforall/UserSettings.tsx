import { useState } from "react";
import SettingsSidebar, { type Tab } from "./SettingsSidebar";
import ProfileSettings from "./sections/ProfileSettings";
import AccountSettings from "./sections/AccountSettings";
import AdminAccess from "./sections/AdminAccess";

export default function UserSettings() {
  const [active, setActive] = useState<Tab>("Profile");

  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-slate-950 px-4 pb-16 pt-28 text-white md:px-8">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-10 h-72 w-72 rounded-full bg-cyan-500/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-indigo-500/15 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-6 lg:flex-row">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <SettingsSidebar active={active} setActive={setActive} />
        </div>

        <div className="flex-1 rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl md:p-8">
          <div className="mb-6 border-b border-white/10 pb-5">
            <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">Account Settings</h1>
            <p className="mt-1 text-sm text-slate-300">
              Manage your profile, security, and access levels.
            </p>
          </div>

          {active === "Profile" && <ProfileSettings />}
          {active === "Account" && <AccountSettings />}
          {active === "Admin Access" && <AdminAccess />}
        </div>
      </div>
    </section>
  );
}
