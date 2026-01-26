import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Coins,
  Globe2,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { useAppDispatch } from "../../../app/hooks";
import { statisticsForAdmin } from "../../../features/Adminconfig/AdminconfigApi";
import type { Stats } from "../../../types/foradmintypes";
import DashboardCard from "../ui/DashboardCard";
import ListCard from "../ui/ListCard";
import StatCard from "../ui/StatCard";

export default function AdminDashboard() {
  const dispatch = useAppDispatch();
  const [stats, setStats] = useState<Stats>({
    countries: 0,
    cities: 0,
    admins: 0,
    users: 0,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await dispatch(statisticsForAdmin()).unwrap();
        setStats({
          countries: res?.countries ?? 0,
          cities: res?.cities ?? 0,
          admins: res?.admins ?? 0,
          users: res?.users ?? 0,
        });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [dispatch]);

  const totalLocations = useMemo(
    () => (stats.countries ?? 0) + (stats.cities ?? 0),
    [stats.countries, stats.cities],
  );

  const trendingCards = [
    {
      title: "Top Destination Packs",
      subtitle: "Curated itineraries",
      meta: "Updated 2 hours ago",
      price: "$4.2K volume",
      time: "24h",
    },
    {
      title: "City Expansion",
      subtitle: "New metro listings",
      meta: "6 new cities added",
      price: "$1.8K impact",
      time: "12h",
    },
    {
      title: "Safety Reports",
      subtitle: "Moderation queue",
      meta: "4 flagged updates",
      price: "Review",
      time: "Now",
    },
  ];

  const topUsers = [
    { name: "Lena Rivera", role: "Content curator", action: "Follow" },
    { name: "Marcus Chen", role: "City editor", action: "Invite" },
    { name: "Samira Holt", role: "Travel analyst", action: "Follow" },
  ];

  const recentActions = [
    { label: "Country listing approved", time: "12m ago" },
    { label: "User access upgraded", time: "1h ago" },
    { label: "City post updated", time: "3h ago" },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/30 via-slate-900/70 to-cyan-500/20 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
          <div className="absolute -top-12 right-0 h-32 w-32 rounded-full bg-cyan-400/30 blur-3xl" />
          <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-white/70">
                <Sparkles className="h-3.5 w-3.5 text-cyan-200" />
                Admin Dashboard
              </div>
              <h1 className="mt-4 text-3xl font-semibold md:text-4xl">
                Command center for TripSphere
              </h1>
              <p className="mt-2 text-sm text-slate-300/70">
                Monitor growth, manage destinations, and keep the platform balanced.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_18px_40px_rgba(56,189,248,0.35)] transition hover:-translate-y-0.5"
              >
                Create / Manage
              </button>
              <button
                type="button"
                className="rounded-2xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/80 transition hover:border-white/25 hover:bg-white/10"
              >
                View reports
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total users"
            value={stats.users}
            icon={<Users className="h-5 w-5" />}
            accent="bg-cyan-400/30"
            helper={loading ? "Loading..." : "Active in system"}
          />
          <StatCard
            label="Countries"
            value={stats.countries}
            icon={<Globe2 className="h-5 w-5" />}
            accent="bg-indigo-400/30"
            helper={`${totalLocations} total locations`}
          />
          <StatCard
            label="Cities"
            value={stats.cities}
            icon={<MapPin className="h-5 w-5" />}
            accent="bg-purple-400/30"
            helper="New additions weekly"
          />
          <StatCard
            label="Admins"
            value={stats.admins}
            icon={<BadgeCheck className="h-5 w-5" />}
            accent="bg-emerald-400/30"
            helper="Verified operators"
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Trending reports</h2>
            <p className="text-xs text-slate-300/70">Latest platform signals</p>
          </div>
          <button
            type="button"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200/80 transition hover:border-white/20 hover:bg-white/10"
          >
            Last 30 days
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {trendingCards.map((card) => (
            <DashboardCard
              key={card.title}
              title={card.title}
              subtitle={card.subtitle}
              meta={card.meta}
              price={card.price}
              time={card.time}
            />
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_18px_55px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white">Balance</p>
              <p className="text-xs text-slate-300/70">Monthly activity</p>
            </div>
            <span className="rounded-full bg-emerald-400/15 px-2 py-1 text-xs text-emerald-200">
              +12%
            </span>
          </div>
          <p className="mt-4 text-3xl font-semibold text-white">$24,980</p>
          <svg viewBox="0 0 200 60" className="mt-4 h-14 w-full">
            <path
              d="M0 45 C 20 20, 40 10, 60 20 C 80 30, 100 8, 120 18 C 140 28, 160 16, 200 8"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="3"
            />
          </svg>
          <div className="mt-4 flex items-center gap-2 text-xs text-slate-300/70">
            <Coins className="h-4 w-4 text-cyan-300" />
            320 actions processed
          </div>
        </div>

        <ListCard
          title="Top users"
          subtitle="Community leaders"
          action={
            <button
              type="button"
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200/80 transition hover:border-white/20 hover:bg-white/10"
            >
              View all
            </button>
          }
        >
          {topUsers.map((user) => (
            <div
              key={user.name}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-400 to-cyan-400 text-sm font-semibold text-slate-950">
                  {user.name[0]}
                </span>
                <div>
                  <p className="text-sm font-medium text-white">{user.name}</p>
                  <p className="text-xs text-slate-300/70">{user.role}</p>
                </div>
              </div>
              <button
                type="button"
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200/80 transition hover:border-white/20 hover:bg-white/10"
              >
                {user.action}
              </button>
            </div>
          ))}
        </ListCard>

        <ListCard title="Recent actions" subtitle="Latest admin events">
          {recentActions.map((action) => (
            <div
              key={action.label}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-xs text-slate-300/80"
            >
              <span className="flex items-center gap-2 text-slate-200/90">
                <ArrowUpRight className="h-4 w-4 text-cyan-300" />
                {action.label}
              </span>
              <span>{action.time}</span>
            </div>
          ))}
        </ListCard>
      </div>
    </div>
  );
}
