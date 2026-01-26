import { useState } from "react";
import { motion } from "framer-motion";
import { Globe2, Moon, SunMedium, ShieldCheck } from "lucide-react";

export default function AdminSettings() {
  const [theme, setTheme] = useState<"system" | "dark" | "light">("system");
  const [language, setLanguage] = useState<"en" | "hy" | "ru">("en");
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [loginAlerts, setLoginAlerts] = useState(true);
  const [strictPasswords, setStrictPasswords] = useState(true);

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-semibold text-slate-100 mb-1">
          Platform Settings
        </h3>
        <p className="text-sm text-slate-400">
          Configure how TripSphere admin panel behaves for all administrators.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-slate-900/70 border border-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">
              <Globe2 className="w-5 h-5 text-cyan-300" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-100">
                Localization
              </h4>
              <p className="text-xs text-slate-400">
                Default admin language and regional settings.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Default language
              </label>
              <select
                value={language}
                onChange={(e) =>
                  setLanguage(e.target.value as "en" | "hy" | "ru")
                }
                className="w-full rounded-xl bg-slate-900 border border-white/10 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
              >
                <option value="en">English</option>
                <option value="hy">Armenian</option>
                <option value="ru">Russian</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-300">
                Maintenance mode
              </span>
              <button
                type="button"
                onClick={() => setMaintenanceMode((v) => !v)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                  maintenanceMode ? "bg-emerald-400" : "bg-slate-600"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-slate-950 transition ${
                    maintenanceMode ? "translate-x-5" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-slate-900/70 border border-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">
              {theme === "dark" ? (
                <Moon className="w-5 h-5 text-indigo-300" />
              ) : theme === "light" ? (
                <SunMedium className="w-5 h-5 text-amber-300" />
              ) : (
                <SunMedium className="w-5 h-5 text-sky-300" />
              )}
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-100">
                Appearance
              </h4>
              <p className="text-xs text-slate-400">
                Choose how the admin panel looks by default.
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTheme("system")}
              className={`flex-1 text-xs py-2 rounded-xl border ${
                theme === "system"
                  ? "border-cyan-400 bg-cyan-500/10"
                  : "border-slate-600 bg-slate-900/60"
              }`}
            >
              System
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`flex-1 text-xs py-2 rounded-xl border ${
                theme === "dark"
                  ? "border-indigo-400 bg-indigo-500/10"
                  : "border-slate-600 bg-slate-900/60"
              }`}
            >
              Dark
            </button>
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`flex-1 text-xs py-2 rounded-xl border ${
                theme === "light"
                  ? "border-amber-300 bg-amber-400/10"
                  : "border-slate-600 bg-slate-900/60"
              }`}
            >
              Light
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-slate-900/70 border border-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-100">
                Security
              </h4>
              <p className="text-xs text-slate-400">
                Control authentication and password policies.
              </p>
            </div>
          </div>

          <div className="space-y-3 text-xs text-slate-300">
            <div className="flex items-center justify-between">
              <span>Strict password policy</span>
              <button
                type="button"
                onClick={() => setStrictPasswords((v) => !v)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                  strictPasswords ? "bg-emerald-400" : "bg-slate-600"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-slate-950 transition ${
                    strictPasswords ? "translate-x-5" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span>Send login alerts to admins</span>
              <button
                type="button"
                onClick={() => setLoginAlerts((v) => !v)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                  loginAlerts ? "bg-cyan-400" : "bg-slate-600"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-slate-950 transition ${
                    loginAlerts ? "translate-x-5" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-slate-900/70 border border-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.7)] flex flex-col justify-between"
        >
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-slate-100 mb-1">
              Summary
            </h4>
            <p className="text-xs text-slate-400">
              These settings are currently local (frontend only). Later, they can
              be synchronized with server-side admin configuration.
            </p>
          </div>

          <div className="text-xs text-slate-300 space-y-1">
            <p>Theme: <span className="font-semibold">{theme}</span></p>
            <p>Language: <span className="font-semibold uppercase">{language}</span></p>
            <p>Maintenance: <span className="font-semibold">{maintenanceMode ? "ON" : "OFF"}</span></p>
            <p>Strict passwords: <span className="font-semibold">{strictPasswords ? "Enabled" : "Disabled"}</span></p>
            <p>Login alerts: <span className="font-semibold">{loginAlerts ? "Enabled" : "Disabled"}</span></p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
