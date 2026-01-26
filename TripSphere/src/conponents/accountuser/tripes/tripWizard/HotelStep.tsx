import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Hotel, Loader2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import { gettopCountres } from "../../../../features/Adminconfig/AdminconfigApi";
import { fetchHotelMeta } from "../../../../features/meta/hotelMetaApi";
import type { TripDay } from "../../../../types/tripes";
import type { HotelMeta } from "../../../../types/hotelMeta";
import Loading from "../../../common/Loading";
import Error from "../../../common/Error";
import getImageSrc from "../../../../utils/getImageSrc";

type Props = {
  tripId: string;
  days: TripDay[];
  cityByDayId: Record<string, string>;
  cityNameByDayId: Record<string, string>;
  selectedHotelsByDayId: Record<string, HotelMeta | null | undefined>;
  onSelectHotel: (dayId: string, hotel: HotelMeta | null) => void;
  onBack: () => void;
  onNext: () => void;
  stepIndex?: number;
  totalSteps?: number;
};

function getCityName(day: TripDay, cityNameByDayId: Record<string, string>) {
  return cityNameByDayId[day._id] || day.cityName || "";
}

const DEBUG_HOTEL_META =
  import.meta.env.DEV &&
  String(import.meta.env.VITE_DEBUG_HOTEL_META || "").toLowerCase() === "true";

function normalizeCityValue(value: unknown) {
  if (value === null || value === undefined) return "";
  const str = String(value).trim();
  if (!str || str === "undefined" || str === "null") return "";
  return str;
}

function isObjectId(value: string) {
  return /^[0-9a-f]{24}$/i.test(value);
}

function resolveCityIdByName(
  cityName: string,
  countries: { cities?: { _id?: string; id?: string; name: string }[] }[]
) {
  if (!cityName || countries.length === 0) return "";
  const needle = cityName.toLowerCase();
  const match = countries
    .flatMap((country) => country.cities || [])
    .find((city) => city.name.toLowerCase() === needle);
  return match?._id || match?.id || "";
}

export default function HotelStep({
  tripId,
  days,
  cityByDayId,
  cityNameByDayId,
  selectedHotelsByDayId,
  onSelectHotel,
  onBack,
  onNext,
  stepIndex = 3,
  totalSteps = 3,
}: Props) {
  const dispatch = useAppDispatch();
  const { items, cache, cityId, loading, error } = useAppSelector((s) => s.hotelMeta);
  const { countries, loading: countriesLoading } = useAppSelector((s) => s.adminconfig);

  const sortedDays = useMemo(() => [...days].sort((a, b) => a.order - b.order), [days]);
  const [selectedDayId, setSelectedDayId] = useState(sortedDays[0]?._id ?? "");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (!sortedDays.length) return;
    setSelectedDayId((prev) => (sortedDays.some((d) => d._id === prev) ? prev : sortedDays[0]._id));
  }, [sortedDays]);

  useEffect(() => {
    setSearchTerm("");
  }, [selectedDayId]);

  const selectedDay = sortedDays.find((d) => d._id === selectedDayId);
  const currentCityId = selectedDay
    ? cityByDayId[selectedDay._id] || selectedDay.cityId || ""
    : "";
  const currentCityName = selectedDay ? getCityName(selectedDay, cityNameByDayId) : "";

  const normalizedCurrentCityId = useMemo(
    () => normalizeCityValue(currentCityId),
    [currentCityId]
  );
  const normalizedCurrentCityName = useMemo(
    () => normalizeCityValue(currentCityName),
    [currentCityName]
  );

  const resolvedCityId = useMemo(() => {
    if (normalizedCurrentCityId && isObjectId(normalizedCurrentCityId)) {
      return normalizedCurrentCityId;
    }
    if (!normalizedCurrentCityName || countriesLoading || countries.length === 0) return "";
    const fromName = resolveCityIdByName(normalizedCurrentCityName, countries);
    return isObjectId(fromName) ? fromName : "";
  }, [countries, countriesLoading, normalizedCurrentCityId, normalizedCurrentCityName]);

  useEffect(() => {
    if (!resolvedCityId) {
      if (countriesLoading) return;
      if (DEBUG_HOTEL_META && selectedDay) {
        console.error(
          "Cannot fetch hotels: backend requires ObjectId via query param id. Invalid or missing cityId."
        );
      }
      return;
    }
    if (DEBUG_HOTEL_META) {
      console.debug("[hotelMeta] dispatch", {
        resolvedCityId,
        currentCityId: normalizedCurrentCityId,
        currentCityName: normalizedCurrentCityName,
        params: { id: resolvedCityId },
      });
    }
    dispatch(fetchHotelMeta({ cityId: resolvedCityId }));
  }, [
    countriesLoading,
    dispatch,
    normalizedCurrentCityId,
    normalizedCurrentCityName,
    resolvedCityId,
    selectedDay,
  ]);

  useEffect(() => {
    if (!countries.length && !countriesLoading) {
      dispatch(gettopCountres());
    }
  }, [countries.length, countriesLoading, dispatch]);

  // Client-side filter only; fetch happens by cityId.

  const itemsForCity = resolvedCityId
    ? cache[resolvedCityId] || (cityId === resolvedCityId ? items : [])
    : [];
  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return itemsForCity;
    const lower = searchTerm.trim().toLowerCase();
    return itemsForCity.filter((item) => item.name?.toLowerCase().includes(lower));
  }, [itemsForCity, searchTerm]);

  const displayItems = filteredItems;

  const loadingForQuery = loading && cityId === resolvedCityId;
  const errorForQuery = error && cityId === resolvedCityId ? error : null;
  const showError = Boolean(errorForQuery && displayItems.length === 0);

  const selectedHotelId = selectedDay ? selectedHotelsByDayId[selectedDay._id]?.id || null : null;
  const selectedItem: HotelMeta | undefined = useMemo(() => {
    if (selectedDay && selectedHotelsByDayId[selectedDay._id]) {
      return selectedHotelsByDayId[selectedDay._id] || undefined;
    }
    return displayItems.find((x) => x.id === selectedHotelId);
  }, [displayItems, selectedDay, selectedHotelId, selectedHotelsByDayId]);

  const handleRetry = () => {
    if (!resolvedCityId) return;
    dispatch(fetchHotelMeta({ cityId: resolvedCityId }));
  };

  const stepLabel = `Step ${stepIndex} of ${totalSteps}`;

  const handleSelectHotel = (hotel: HotelMeta) => {
    if (!selectedDay) return;
    onSelectHotel(selectedDay._id, hotel);
  };

  const handleClearSelection = () => {
    if (!selectedDay) return;
    onSelectHotel(selectedDay._id, null);
  };

  const canProceed =
    sortedDays.length > 0 &&
    sortedDays.every((day) => Boolean(selectedHotelsByDayId[day._id]));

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
            Choose Your Hotel
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-200/80 md:text-base">
            Trip: <span className="font-semibold text-white">{tripId}</span>. Pick a day, then choose a hotel for that city.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl md:p-7">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="w-full md:max-w-xs">
              <label className="text-xs font-medium text-slate-300">Day</label>
              <select
                value={selectedDayId}
                onChange={(e) => setSelectedDayId(e.target.value)}
                className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:ring-2 focus:ring-cyan-400/25"
              >
                {sortedDays.map((day) => (
                  <option key={day._id} value={day._id}>
                    Day {day.order + 1}
                  </option>
                ))}
              </select>
            </div>

            <div className="text-sm text-slate-200/85">
              City: <span className="font-semibold text-white">{currentCityName || "—"}</span>
            </div>

            <div className="text-xs text-slate-300">
              {loadingForQuery ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Loading hotels...
                </span>
              ) : (
                <>
                  Results: <span className="font-semibold text-white">{displayItems.length}</span>
                </>
              )}
            </div>
          </div>

          <div className="mt-5">
            <label className="text-xs font-medium text-slate-300">Search hotels</label>
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.preventDefault();
                  setSearchTerm("");
                  handleClearSelection();
                }
              }}
              placeholder="Start typing to search..."
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-cyan-400/25"
            />
          </div>

          {showError ? <div className="mt-4"><Error message={errorForQuery as string} onRetry={handleRetry} /></div> : null}

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {displayItems.map((hotel) => {
              const isSelected = selectedHotelId === hotel.id;
              return (
                <button
                  key={hotel.id}
                  type="button"
                  onClick={() => handleSelectHotel(hotel)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      e.preventDefault();
                      handleClearSelection();
                    }
                  }}
                  aria-pressed={isSelected}
                  className={[
                    "text-left rounded-3xl border p-5 shadow-[0_15px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40",
                    isSelected
                      ? "bg-cyan-500/10 border-cyan-300/40 ring-2 ring-cyan-400/25"
                      : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10",
                  ].join(" ")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Hotel className="h-5 w-5 text-cyan-200" />
                        <p className="truncate font-bold text-white">{hotel.name}</p>
                      </div>
                      <p className="mt-1 text-xs text-slate-300">
                        {hotel.type ? `Type: ${hotel.type}` : hotel.address || "Type: —"}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {hotel.stars ? `Rating: ${hotel.stars}★` : "Rating: —"}
                      </p>
                    </div>
                    {isSelected ? <CheckCircle2 className="h-6 w-6 shrink-0 text-cyan-300" /> : null}
                  </div>

                  {hotel.address ? (
                    <p className="mt-4 text-xs text-slate-400">{hotel.address}</p>
                  ) : (
                    <p className="mt-4 text-xs text-slate-400">No address</p>
                  )}
                </button>
              );
            })}

            {loadingForQuery && displayItems.length === 0 ? (
              <div className="col-span-full">
                <Loading />
              </div>
            ) : null}

            {!loadingForQuery && !searchTerm.trim() ? (
              <div className="col-span-full rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-sm text-slate-200/80">
                Start typing to search for hotels.
              </div>
            ) : null}

            {!loadingForQuery && !showError && searchTerm.trim() && displayItems.length === 0 ? (
              <div className="col-span-full rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-sm text-slate-200/80">
                No results for "{searchTerm.trim()}".
              </div>
            ) : null}
          </div>

          <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-5 md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-slate-200/80">
              {selectedItem ? (
                <>
                  Selected: <span className="font-semibold text-white">{selectedItem.name}</span>
                </>
              ) : (
                "Select a hotel to continue."
              )}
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
                onClick={onNext}
                disabled={!canProceed}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-2.5 font-semibold text-slate-900 shadow-lg shadow-cyan-500/25 transition hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-300/80">
          Tip: This step uses <span className="font-semibold text-white">/metadata/hotels?cityId=</span> for lookup.
        </p>
      </div>
    </section>
  );
}
