import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { AxiosError } from "axios";
import { Loader2 } from "lucide-react";
import { Axios } from "../../../../configApp/axios-config";
import type { ApiErrorResponse, ApiResponse } from "../../../../types/ResponseType";
import type { ICity } from "../../../../types/city";
import type { ITrip, TripDay } from "../../../../types/tripes";
import TripHeader from "./TripHeader";
import TripActivityManager from "../../../../features/Tripes/TripActivityManager";
import getImageSrc from "../../../../utils/getImageSrc";

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-inner shadow-black/10">
      <p className="text-[11px] uppercase tracking-wide text-slate-300/90">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

function daysBetween(start?: string, end?: string) {
  if (!start || !end) return 1;
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  if (Number.isNaN(s) || Number.isNaN(e) || e < s) return 1;
  const ms = e - s;
  const days = Math.floor(ms / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, days);
}

export default function TripDetails({ trip }: { trip: ITrip }) {
  const totalDays = useMemo(
    () => daysBetween(trip.startDate, trip.endDate),
    [trip.startDate, trip.endDate]
  );

  const [selectedDayIndex, setSelectedDayIndex] = useState(1);
  const [cityId, setCityId] = useState("");
  const [tripDays, setTripDays] = useState<TripDay[]>([]);
  const [cityIdByDayId, setCityIdByDayId] = useState<Record<string, string>>({});
  const [loadingDays, setLoadingDays] = useState(false);
  const [daysError, setDaysError] = useState<string | null>(null);
  const cancelledRef = useRef(false);

  const dayOptions = tripDays.length
    ? tripDays
    : Array.from({ length: totalDays }, (_, i) => i + 1);

  const selectedTripDayId = tripDays[selectedDayIndex - 1]?._id ?? "";

  const loadTripDays = useCallback(async () => {
    if (cancelledRef.current) return;
    setLoadingDays(true);
    setDaysError(null);
    try {
      const res = await Axios.get<ApiResponse<TripDay[]>>(`/trip-day/all/${trip._id}`);
      if (cancelledRef.current) return;
      const days = [...res.data.payload].sort((a, b) => a.order - b.order);
      setTripDays(days);
      setSelectedDayIndex((prev) => {
        const max = days.length || 1;
        return prev > max ? 1 : prev;
      });

      const uniqueCityNames = Array.from(new Set(days.map((d) => d.cityName).filter(Boolean)));

      const cityEntries = await Promise.all(
        uniqueCityNames.map(async (name) => {
          const cityRes = await Axios.get<ApiResponse<ICity[]>>("/city/search", {
            params: { name },
          });
          if (cancelledRef.current) return null;
          const cities = cityRes.data.payload.map((c) => ({ ...c, id: c._id }));
          const exactMatch =
            cities.find((c) => c.name.toLowerCase() === name.toLowerCase()) || cities[0];
          return exactMatch ? [name, exactMatch._id] : null;
        })
      );
      if (cancelledRef.current) return;

      const cityIdByName = cityEntries.reduce<Record<string, string>>((acc, entry) => {
        if (!entry) return acc;
        const [name, id] = entry;
        acc[name] = id;
        return acc;
      }, {});

      const byDayId = days.reduce<Record<string, string>>((acc, day) => {
        const id = cityIdByName[day.cityName];
        if (id) acc[day._id] = id;
        return acc;
      }, {});

      setCityIdByDayId(byDayId);
    } catch (err) {
      if (cancelledRef.current) return;
      const error = err as AxiosError<ApiErrorResponse>;
      setDaysError(error.response?.data?.message || "Failed to load trip days");
    } finally {
      if (cancelledRef.current) return;
      setLoadingDays(false);
    }
  }, [trip._id]);

  useEffect(() => {
    cancelledRef.current = false;
    void loadTripDays();
    return () => {
      cancelledRef.current = true;
    };
  }, [loadTripDays]);

  useEffect(() => {
    if (!selectedTripDayId) {
      setCityId("");
      return;
    }
    setCityId(cityIdByDayId[selectedTripDayId] || "");
  }, [selectedTripDayId, cityIdByDayId]);

  const tripDayId = useMemo(() => selectedTripDayId, [selectedTripDayId]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <TripHeader trip={trip} />

      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">Trip Overview</h2>
              <p className="mt-3 leading-relaxed text-slate-300/95">
                {trip.description || "No description."}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <StatPill label="Start" value={trip.startDate?.slice(0, 10) || "—"} />
                <StatPill label="End" value={trip.endDate?.slice(0, 10) || "—"} />
                <StatPill label="Days" value={`${totalDays}`} />
                <StatPill label="Privacy" value={trip.isPrivate ? "Private" : "Public"} />
              </div>
            </div>

            <div className="w-full lg:w-[320px]">
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                <div className="relative h-[200px]">
                  <img
                    src={getImageSrc(trip.coverImage, "/fonBody.jpg")}
                    alt="cover"
                    className="h-full w-full object-cover opacity-90"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        getImageSrc(undefined, "/fonBody.jpg");
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-sm text-white/80">Cover</p>
                    <p className="font-semibold truncate">{trip.title}</p>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-400">Tip: Upload a cover for a nicer gallery view.</p>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-slate-900/50 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="text-xl font-bold">Manage Activities</h3>
              <p className="mt-1 text-sm text-slate-300">
                Select a day and a city, then add or edit activities.
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 md:w-auto">
              <div>
                <label className="text-xs font-medium text-slate-300">Day</label>
                <select
                  value={selectedDayIndex}
                  onChange={(e) => setSelectedDayIndex(Number(e.target.value))}
                  disabled={loadingDays}
                  className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:ring-2 focus:ring-cyan-400/25 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {dayOptions.map((d, i) => {
                    const value = typeof d === "number" ? d : i + 1;
                    return (
                      <option key={value} value={value}>
                        Day {value}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-300">City ID</label>
                <input
                  value={cityId}
                  onChange={(e) => setCityId(e.target.value)}
                  placeholder={loadingDays ? "Loading city..." : "Paste cityId here for now"}
                  className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:ring-2 focus:ring-indigo-400/25"
                />
                <p className="mt-1 text-[11px] text-slate-400/90">
                  City ID is used to fetch activities and metadata.
                </p>
              </div>
            </div>
          </div>

          {loadingDays ? (
            <div className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200/90">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-cyan-300" />
              Loading trip days...
            </div>
          ) : null}
          {daysError ? (
            <div role="alert" className="mt-4 rounded-2xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-200">
              <div>{daysError}</div>
              <button
                onClick={() => void loadTripDays()}
                disabled={loadingDays}
                className="mt-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-70"
              >
                Retry
              </button>
            </div>
          ) : null}
          {!loadingDays && !daysError && tripDays.length === 0 ? (
            <div className="mt-4 rounded-2xl bg-white/5 border border-white/10 p-4 text-slate-300 text-sm">
              No trip days found yet. Add trip days before managing activities.
            </div>
          ) : null}

          <div className="mt-6">
            <TripActivityManager tripId={trip._id} tripDayId={tripDayId} cityId={cityId} />
          </div>

          <p className="mt-4 text-xs text-slate-400">
            Note: Day IDs come from your backend trip days when available.
          </p>
        </div>
      </div>
    </div>
  );
}
