import { useMemo } from "react";
import type { ITrip, TripDay } from "../../../types/tripes";

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <p className="text-[11px] uppercase tracking-wide text-slate-300/90">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value || "—"}</p>
    </div>
  );
}

function daysBetween(start?: string, end?: string) {
  if (!start || !end) return 1;
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  if (Number.isNaN(s) || Number.isNaN(e) || e < s) return 1;
  const days = Math.floor((e - s) / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, days);
}

export default function TripDetailsPanel({ trip }: { trip: ITrip }) {
  const dayObjects = useMemo(
    () =>
      Array.isArray(trip.days)
        ? trip.days.filter((d): d is TripDay => typeof d === "object" && d !== null && "_id" in d)
        : [],
    [trip.days]
  );

  const activityCount = useMemo(() => {
    return dayObjects.reduce((total, day) => {
      if (!Array.isArray(day.activities)) return total;
      return total + day.activities.length;
    }, 0);
  }, [dayObjects]);

  const cities = useMemo(() => {
    const names = dayObjects.map((d) => d.cityName).filter(Boolean);
    return Array.from(new Set(names));
  }, [dayObjects]);

  const hotels = useMemo(() => {
    const names = dayObjects.map((d) => d.hotel?.name).filter(Boolean);
    return Array.from(new Set(names));
  }, [dayObjects]);

  const createdAt = (trip as ITrip & { createdAt?: string }).createdAt;
  const duration = daysBetween(trip.startDate, trip.endDate);

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.55)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="text-lg font-semibold text-white">Trip Details</h4>
        <span className="text-[11px] text-slate-400">ID: {trip._id}</span>
      </div>

      <div className="mt-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Overview</p>
        <p className="mt-2 text-sm text-slate-300 leading-relaxed">
          {trip.description || "—"}
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <DetailItem label="Start date" value={trip.startDate?.slice(0, 10) || "—"} />
        <DetailItem label="End date" value={trip.endDate?.slice(0, 10) || "—"} />
        <DetailItem label="Duration" value={`${duration} day${duration > 1 ? "s" : ""}`} />
        <DetailItem label="Privacy" value={trip.isPrivate ? "Private" : "Public"} />
      </div>

      <div className="mt-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Location</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <DetailItem label="Country" value={trip.country || "—"} />
          <DetailItem label="Cities" value={cities.length ? cities.join(", ") : "—"} />
        </div>
      </div>

      <div className="mt-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Hotels & Activities</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <DetailItem label="Hotel" value={hotels.length ? hotels.join(", ") : "—"} />
          <DetailItem label="Activities" value={activityCount ? `${activityCount}` : "—"} />
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <DetailItem label="Trip days" value={`${trip.days?.length ?? 0}`} />
        <DetailItem label="Created" value={createdAt ? createdAt.slice(0, 10) : "—"} />
      </div>
    </div>
  );
}
