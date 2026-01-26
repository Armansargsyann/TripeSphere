import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Loader2, MapPinned } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import { gettopCountres } from "../../../../features/Adminconfig/AdminconfigApi";
import { createTripDay, getTripDaysByTripId } from "../../../../features/Tripes/tripDayApi";
import type { TripDay } from "../../../../features/Tripes/tripDayTypes";
import type { ICity } from "../../../../types/city";
import type { ICountry } from "../../../../types/countries&citys";
import getImageSrc from "../../../../utils/getImageSrc";

type CityStepPayload = {
  days: TripDay[];
  cityByDayId: Record<string, string>;
  cityNameByDayId: Record<string, string>;
};

type Props = {
  tripId: string;
  dayCount: number;
  countryId: string;
  countryName: string;
  onBack: () => void;
  onNext: (payload: CityStepPayload) => void;
  stepIndex?: number;
  totalSteps?: number;
};

function normalizeCityId(city: ICity) {
  return city._id || city.id;
}

function resolveCityIdByName(cities: ICity[], cityName?: string) {
  if (!cityName) return "";
  const match = cities.find((c) => c.name.toLowerCase() === cityName.toLowerCase());
  return match ? normalizeCityId(match) : "";
}

function getCountry(countries: ICountry[], countryId: string) {
  return countries.find((c) => c._id === countryId);
}

export default function CityStep({
  tripId,
  dayCount,
  countryId,
  countryName,
  onBack,
  onNext,
  stepIndex = 2,
  totalSteps = 3,
}: Props) {
  const dispatch = useAppDispatch();
  const { countries, loading, error } = useAppSelector((s) => s.adminconfig);

  const [cityByOrder, setCityByOrder] = useState<Record<number, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!countries.length && !loading) {
      dispatch(gettopCountres());
    }
  }, [countries.length, dispatch, loading]);

  const selectedCountry = useMemo(() => getCountry(countries, countryId), [countries, countryId]);
  const cities = selectedCountry?.cities ?? [];

  useEffect(() => {
    setCityByOrder({});
  }, [countryId]);

  useEffect(() => {
    if (!cities.length) return;
    const defaultCityId = normalizeCityId(cities[0]);
    setCityByOrder((prev) => {
      const next = { ...prev };
      for (let order = 0; order < dayCount; order += 1) {
        if (!next[order]) {
          next[order] = defaultCityId;
        }
      }
      return next;
    });
  }, [cities, dayCount]);

  const missingCityCount = useMemo(() => {
    let missing = 0;
    for (let order = 0; order < dayCount; order += 1) {
      if (!cityByOrder[order]) missing += 1;
    }
    return missing;
  }, [cityByOrder, dayCount]);

  const isValid = cities.length > 0 && missingCityCount === 0;

  const handleRetryCountries = () => {
    dispatch(gettopCountres());
  };

  const stepLabel = `Step ${stepIndex} of ${totalSteps}`;

  const handleSelectCity = (order: number, cityId: string) => {
    setCityByOrder((prev) => ({ ...prev, [order]: cityId }));
  };

  const handleNext = async () => {
    if (!isValid || submitting) return;
    if (!tripId || !tripId.trim()) {
      setSubmitError("Trip not created yet. Please go back and try again.");
      return;
    }
    setSubmitting(true);
    setSubmitError(null);

    try {
      let existingDays: TripDay[] = [];
      try {
        existingDays = await dispatch(getTripDaysByTripId(tripId)).unwrap();
      } catch (err) {
        const message = typeof err === "string" ? err : "";
        if (!/not found/i.test(message)) {
          throw err;
        }
      }

      const existingByOrder = existingDays.reduce<Record<number, TripDay>>((acc, day) => {
        acc[day.order] = day;
        return acc;
      }, {});

      const createdDays: TripDay[] = [];

      for (let order = 0; order < dayCount; order += 1) {
        if (existingByOrder[order]) continue;
        const cityIdForOrder = cityByOrder[order];
        if (!cityIdForOrder) {
          throw new Error(`Missing city for day ${order + 1}`);
        }
        const created = await dispatch(
          createTripDay({
            tripId,
            order,
            cityId: cityIdForOrder,
          })
        ).unwrap();
        createdDays.push(created);
      }

      const mergedByOrder = [...existingDays, ...createdDays].reduce<Record<number, TripDay>>(
        (acc, day) => {
          acc[day.order] = day;
          return acc;
        },
        {}
      );

      const mergedDays = Object.values(mergedByOrder).sort((a, b) => a.order - b.order);

      const cityByDayId = mergedDays.reduce<Record<string, string>>((acc, day) => {
        const selectedCityId = cityByOrder[day.order];
        const resolvedCityId = selectedCityId || resolveCityIdByName(cities, day.cityName);
        if (resolvedCityId) acc[day._id] = resolvedCityId;
        return acc;
      }, {});

      const cityNameByDayId = mergedDays.reduce<Record<string, string>>((acc, day) => {
        const cityIdForDay = cityByDayId[day._id];
        const matchedCity = cities.find((c) => normalizeCityId(c) === cityIdForDay);
        acc[day._id] = matchedCity?.name || day.cityName || "";
        return acc;
      }, {});

      const daysWithCityId = mergedDays.map((day) => {
        const cityIdForDay = cityByDayId[day._id];
        return cityIdForDay ? { ...day, cityId: cityIdForDay } : day;
      });

      onNext({
        days: daysWithCityId,
        cityByDayId,
        cityNameByDayId,
      });
    } catch (err) {
      let message = "Failed to save trip days";
      if (typeof err === "string") {
        message = err;
      } else if (err instanceof Error && err.message) {
        message = err.message;
      }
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

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-10">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-slate-200/90">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            {stepLabel}
          </div>
          <h1 className="bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500 bg-clip-text text-4xl font-extrabold text-transparent md:text-5xl">
            Choose Cities
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-200/80 md:text-base">
            Country: <span className="font-semibold text-white">{countryName || "—"}</span>. Select a city for each day.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl md:p-7">
          {loading ? (
            <div className="inline-flex items-center gap-2 text-sm text-slate-200">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading cities...
            </div>
          ) : null}

          {error ? (
            <div role="alert" className="mt-4 rounded-2xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-200">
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

          {!loading && !error && cities.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-slate-200/85">
              No cities are available for this country yet.
            </div>
          ) : null}

          {cities.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {Array.from({ length: dayCount }, (_, idx) => idx).map((order) => (
                <div key={order} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center gap-2 text-sm text-slate-200">
                    <MapPinned className="h-4 w-4 text-cyan-200" />
                    Day {order + 1}
                  </div>
                  <select
                    value={cityByOrder[order] || ""}
                    onChange={(e) => handleSelectCity(order, e.target.value)}
                    className="mt-3 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:ring-2 focus:ring-cyan-400/25"
                  >
                    <option value="" disabled>
                      Select city
                    </option>
                    {cities.map((city) => {
                      const id = normalizeCityId(city);
                      return (
                        <option key={id} value={id}>
                          {city.name}
                        </option>
                      );
                    })}
                  </select>
                </div>
              ))}
            </div>
          ) : null}

          {submitError ? (
            <div role="alert" className="mt-5 rounded-2xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-200">
              {submitError}
            </div>
          ) : null}

          <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-5 md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-slate-200/80">
              Trip: <span className="font-semibold text-white">{tripId}</span>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-2.5 text-slate-200 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>

              <button
                type="button"
                onClick={() => void handleNext()}
                disabled={!isValid || submitting}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-2.5 font-semibold text-slate-900 shadow-lg shadow-cyan-500/25 transition hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    Next
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
