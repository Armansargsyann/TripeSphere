import { type FormEvent, useEffect, useMemo, useState } from "react";
import { ArrowRight, CalendarDays, Globe2, Loader2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import { gettopCountres } from "../../../../features/Adminconfig/AdminconfigApi";
import { createTrip } from "../../../../features/Tripes/TripeApi";
import type { ICountry } from "../../../../types/countries&citys";
import getImageSrc from "../../../../utils/getImageSrc";

type TripBasicsPayload = {
  tripId: string;
  dayCount: number;
  countryId: string;
  countryName: string;
  startDate: string;
  endDate: string;
};

type Props = {
  onNext: (payload: TripBasicsPayload) => void;
  stepIndex?: number;
  totalSteps?: number;
};

function daysBetween(start?: string, end?: string) {
  if (!start || !end) return 1;
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  if (Number.isNaN(s) || Number.isNaN(e) || e < s) return 1;
  const ms = e - s;
  const days = Math.floor(ms / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, days);
}

function getCountryName(countries: ICountry[], countryId: string) {
  return countries.find((c) => c._id === countryId)?.name || "";
}

export default function TripBasicsStep({ onNext, stepIndex = 1, totalSteps = 3 }: Props) {
  const dispatch = useAppDispatch();
  const { countries, loading, error } = useAppSelector((s) => s.adminconfig);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [countryId, setCountryId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!countries.length && !loading) {
      dispatch(gettopCountres());
    }
  }, [countries.length, dispatch, loading]);

  const dayCount = useMemo(() => daysBetween(startDate, endDate), [endDate, startDate]);

  const isValid =
    title.trim().length > 0 &&
    countryId.trim().length > 0 &&
    startDate.trim().length > 0 &&
    endDate.trim().length > 0;

  const handleRetryCountries = () => {
    dispatch(gettopCountres());
  };

  const stepLabel = `Step ${stepIndex} of ${totalSteps}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isValid || submitting) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const trip = await dispatch(
        createTrip({
          title: title.trim(),
          description: description.trim(),
          startDate,
          endDate,
          countryId,
        })
      ).unwrap();

      const countryName = getCountryName(countries, countryId);

      onNext({
        tripId: trip._id,
        dayCount,
        countryId,
        countryName,
        startDate,
        endDate,
      });
    } catch (err) {
      const message = typeof err === "string" ? err : "Failed to create trip";
      setSubmitError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-slate-950 pt-28 pb-20">
      <div className="absolute inset-0">
        <img
          src={getImageSrc(undefined, "/fonBody.jpg")}
          className="h-full w-full object-cover opacity-75"
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/35" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 md:px-10">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-slate-200/90">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            {stepLabel}
          </div>
          <h1 className="bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500 bg-clip-text text-4xl font-extrabold text-transparent md:text-5xl">
            Plan Your Trip
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-200/80 md:text-base">
            Start with the basics, then we will pick cities and hotels day by day.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl md:p-7"
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="text-xs font-medium text-slate-300">Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Summer in Italy"
                className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:ring-2 focus:ring-cyan-400/25"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-xs font-medium text-slate-300">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="What is the vibe, plan, and purpose of this trip?"
                className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:ring-2 focus:ring-indigo-400/25"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-300">Country</label>
              <div className="relative mt-1">
                <Globe2 className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-cyan-200" />
                <select
                  value={countryId}
                  onChange={(e) => setCountryId(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 py-3 pl-10 pr-4 text-white outline-none transition focus:ring-2 focus:ring-cyan-400/25 disabled:cursor-not-allowed disabled:opacity-70"
                  disabled={loading}
                >
                  <option value="">Select a country</option>
                  {countries.map((country) => (
                    <option key={country._id} value={country._id}>
                      {country.name}
                    </option>
                  ))}
                </select>
              </div>
              {loading ? (
                <div className="mt-2 inline-flex items-center gap-2 text-xs text-slate-300">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Loading countries...
                </div>
              ) : null}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="text-xs font-medium text-slate-300">Start Date</label>
                <div className="relative mt-1">
                  <CalendarDays className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-cyan-200" />
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/60 py-3 pl-10 pr-4 text-white outline-none transition focus:ring-2 focus:ring-cyan-400/25"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-300">End Date</label>
                <div className="relative mt-1">
                  <CalendarDays className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-indigo-200" />
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/60 py-3 pl-10 pr-4 text-white outline-none transition focus:ring-2 focus:ring-indigo-400/25"
                  />
                </div>
              </div>
            </div>
          </div>

          {error ? (
            <div role="alert" className="mt-5 rounded-2xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-200">
              <div>{error}</div>
              <button
                type="button"
                onClick={handleRetryCountries}
                className="mt-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-white transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              >
                Retry
              </button>
            </div>
          ) : null}

          {submitError ? (
            <div className="mt-5 rounded-2xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-200">
              {submitError}
            </div>
          ) : null}

          <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-5 md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-slate-200/80">
              Trip length: <span className="font-semibold text-white">{dayCount}</span> day{dayCount === 1 ? "" : "s"}
            </div>

            <button
              type="submit"
              disabled={!isValid || submitting}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-2.5 font-semibold text-slate-900 shadow-lg shadow-cyan-500/25 transition hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
