import { useEffect, useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { useAppDispatch } from "../../app/hooks";
import { statisticsForAdmin } from "../../features/Adminconfig/AdminconfigApi";
import type { Stats } from "../../types/foradmintypes";
import VortexBackground from "../common/VortexBackground";
function StatCard({
  title,
  value,
  subtitle,
  gradient,
  icon,
}: {
  title: string;
  value: number;
  subtitle: string;
  gradient: string;
  icon: React.ReactNode;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-white/10 p-6 text-white shadow-[0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl ${gradient}`}
    >
      <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-white/15 blur-2xl" />
      <div className="absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-white/10 blur-2xl" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-[0.2em] text-white/75">
            {title}
          </p>
          <p className="mt-2 text-4xl font-extrabold tracking-tight">
            {value}
          </p>
          <p className="mt-2 text-sm text-white/75">{subtitle}</p>
        </div>

        <div className="shrink-0 rounded-2xl bg-white/15 p-3 ring-1 ring-white/20 backdrop-blur">
          {icon}
        </div>
      </div>
    </div>
  );
}
export default function AdminStatisticsPage() {
  const dispatch = useAppDispatch();
  const [stats, setStats] = useState<Stats>({
    countries: 0,
    cities: 0,
    admins: 0,
    users: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const load = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await dispatch(statisticsForAdmin()).unwrap();
      setStats({
        countries: res?.countries ?? 0,
        cities: res?.cities ?? 0,
        admins: res?.admins ?? 0,
        users: res?.users ?? 0,
      });
      setLastUpdated(new Date());
    } catch (e) {
      const message = e instanceof Error ? e.message : "Failed to fetch statistics";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const totalLocations = useMemo(
    () => (stats.countries ?? 0) + (stats.cities ?? 0),
    [stats.countries, stats.cities],
  );

  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-14 text-white">
      <VortexBackground />
      <div className="mx-auto max-w-6xl">
        <div className="relative rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
          <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/5 via-transparent to-white/5" />
          <div className="relative">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-white/70">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-200" />
                  User Portal
                </div>
                <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
                  Your Space, Elevated
                </h1>
                <p className="mt-3 max-w-2xl text-sm text-slate-200/80 md:text-base">
                  A curated view of TripSphere activity with premium-level clarity and balance.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-200/80">
                  <span className="rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/10">
                    Total locations:{" "}
                    <span className="font-semibold text-white">{totalLocations}</span>
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/10">
                    {lastUpdated
                      ? `Last updated: ${lastUpdated.toLocaleString()}`
                      : "Last updated: —"}
                  </span>
                  {loading ? (
                    <span className="rounded-full bg-cyan-500/20 px-3 py-1 ring-1 ring-cyan-400/30 text-cyan-100">
                      Loading…
                    </span>
                  ) : null}
                </div>
              </div>

              <button
                onClick={load}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white/90 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-[0_12px_30px_rgba(56,189,248,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(56,189,248,0.45)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Refresh
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/10">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    className={loading ? "animate-spin" : ""}
                  >
                    <path
                      d="M20 12a8 8 0 10-2.34 5.66"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M20 8v4h-4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </div>

            {error ? (
              <div className="mt-6 rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
                {error}
              </div>
            ) : null}

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Countries"
                value={stats.countries}
                subtitle="Total countries in system"
                gradient="bg-gradient-to-r from-indigo-500/90 to-violet-500/90"
                icon={
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M21 10c0 6-9 12-9 12S3 16 3 10a9 9 0 1118 0z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 10a3 3 0 100-6 3 3 0 000 6z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                }
              />

              <StatCard
                title="Cities"
                value={stats.cities}
                subtitle="Total cities in system"
                gradient="bg-gradient-to-r from-emerald-500/90 to-teal-500/90"
                icon={
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 21V8l7-3v16"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10 21V4l11 4v13"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M6 13h1M6 16h1M13 10h1M13 13h1M17 12h1M17 15h1"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                }
              />
              <StatCard
                title="Admins"
                value={stats.admins}
                subtitle="Users with admin role"
                gradient="bg-gradient-to-r from-fuchsia-500/90 to-pink-500/90"
                icon={
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 12l2 2 4-4"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                }
              />
              <StatCard
                title="Users"
                value={stats.users}
                subtitle="Total registered users"
                gradient="bg-gradient-to-r from-orange-500/90 to-rose-500/90"
                icon={
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 21a8 8 0 10-16 0"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 13a4 4 0 100-8 4 4 0 000 8z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                }
              />
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_16px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">Summary</h2>
                  <p className="mt-1 text-sm text-slate-200/80">
                    Countries + Cities ={" "}
                    <span className="font-semibold text-white">{totalLocations}</span>
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/10 px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-200/70">
                      Admin Ratio
                    </p>
                    <p className="text-lg font-bold">
                      {stats.users === 0
                        ? "—"
                        : `${Math.round((stats.admins / stats.users) * 100)}%`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
