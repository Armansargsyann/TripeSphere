import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch } from "../../../../app/hooks";
import CityStep from "./CityStep";
import HotelStep from "./HotelStep";
import TripBasicsStep from "./TripBasicsStep";
import type { TripDay } from "../../../../types/tripes";
import type { HotelMeta } from "../../../../types/hotelMeta";
import type { ActivityMeta } from "../../../../types/activityMeta";
import type { NightLifeMeta } from "../../../../types/nightLifeMeta";
import ActivitiesStep from "./ActivitiesStep";
import NightLifeStep from "./NightLifeStep";
import { updateTripDay } from "../../../../features/Tripes/tripDayApi";
import { createNightActivity, createTripActivity } from "../../../../features/Tripes/tripActivityApi";
import getImageSrc from "../../../../utils/getImageSrc";

// Manual test checklist:
// - Select city -> request includes cityId (+ name) -> no 404/City not found.
// - Hotels list renders or empty state.
// - Proceed to next -> no 400 from /trip-day/all.
// - Back/Next retains selections.
type BasicsState = {
  tripId: string;
  dayCount: number;
  countryId: string;
  countryName: string;
  startDate: string;
  endDate: string;
};

export default function CreateTripWizardPage() {
  const dispatch = useAppDispatch();
  const totalSteps = 5;
  const [step, setStep] = useState(1);
  const [basics, setBasics] = useState<BasicsState | null>(null);
  const [days, setDays] = useState<TripDay[]>([]);
  const [cityByDayId, setCityByDayId] = useState<Record<string, string>>({});
  const [cityNameByDayId, setCityNameByDayId] = useState<Record<string, string>>({});
  const [selectedHotelsByDayId, setSelectedHotelsByDayId] = useState<Record<string, HotelMeta | null>>({});
  const [selectedActivitiesByDayId, setSelectedActivitiesByDayId] = useState<Record<string, ActivityMeta | null>>({});
  const [selectedNightLifeByDayId, setSelectedNightLifeByDayId] = useState<Record<string, NightLifeMeta | null>>({});
  const [savedHotelsByDayId, setSavedHotelsByDayId] = useState<Record<string, string>>({});
  const [savedActivitiesByDayId, setSavedActivitiesByDayId] = useState<Record<string, string>>({});
  const [savedNightLifeByDayId, setSavedNightLifeByDayId] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);

  const canEnterStep3 = basics && days.length > 0;

  const sortedDays = useMemo(() => [...days].sort((a, b) => a.order - b.order), [days]);

  const clearSavedHotel = (dayId: string) => {
    setSavedHotelsByDayId((prev) => {
      if (!prev[dayId]) return prev;
      const next = { ...prev };
      delete next[dayId];
      return next;
    });
  };

  const clearSavedActivity = (dayId: string) => {
    setSavedActivitiesByDayId((prev) => {
      if (!prev[dayId]) return prev;
      const next = { ...prev };
      delete next[dayId];
      return next;
    });
  };

  const clearSavedNightLife = (dayId: string) => {
    setSavedNightLifeByDayId((prev) => {
      if (!prev[dayId]) return prev;
      const next = { ...prev };
      delete next[dayId];
      return next;
    });
  };

  const handleSelectHotel = (dayId: string, hotel: HotelMeta | null) => {
    setSelectedHotelsByDayId((prev) => ({ ...prev, [dayId]: hotel }));
    if (!hotel || savedHotelsByDayId[dayId] !== hotel.id) {
      clearSavedHotel(dayId);
    }
  };

  const handleSelectActivity = (dayId: string, activity: ActivityMeta | null) => {
    setSelectedActivitiesByDayId((prev) => ({ ...prev, [dayId]: activity }));
    if (!activity || savedActivitiesByDayId[dayId] !== activity.id) {
      clearSavedActivity(dayId);
    }
  };

  const handleSelectNightLife = (dayId: string, activity: NightLifeMeta | null) => {
    setSelectedNightLifeByDayId((prev) => ({ ...prev, [dayId]: activity }));
    if (!activity || savedNightLifeByDayId[dayId] !== activity.id) {
      clearSavedNightLife(dayId);
    }
  };

  const handleComplete = async () => {
    const nextSavedHotels = { ...savedHotelsByDayId };
    const nextSavedActivities = { ...savedActivitiesByDayId };
    const nextSavedNightLife = { ...savedNightLifeByDayId };

    try {
      for (const day of sortedDays) {
        const cityId = cityByDayId[day._id];
        const hotel = selectedHotelsByDayId[day._id];
        if (!cityId || !hotel) continue;
        if (nextSavedHotels[day._id] === hotel.id) continue;
        await dispatch(
          updateTripDay({
            id: day._id,
            cityId,
            hotelId: hotel.id,
          })
        ).unwrap();
        nextSavedHotels[day._id] = hotel.id;
        setSavedHotelsByDayId({ ...nextSavedHotels });
      }

      for (const day of sortedDays) {
        const cityId = cityByDayId[day._id];
        const activity = selectedActivitiesByDayId[day._id];
        if (!cityId || !activity) continue;
        if (nextSavedActivities[day._id] === activity.id) continue;
        await dispatch(
          createTripActivity({
            tripDayId: day._id,
            cityId,
            activityId: activity.id,
          })
        ).unwrap();
        nextSavedActivities[day._id] = activity.id;
        setSavedActivitiesByDayId({ ...nextSavedActivities });
      }

      for (const day of sortedDays) {
        const cityId = cityByDayId[day._id];
        const activity = selectedNightLifeByDayId[day._id];
        if (!cityId || !activity) continue;
        if (nextSavedNightLife[day._id] === activity.id) continue;
        await dispatch(
          createNightActivity({
            tripDayId: day._id,
            cityId,
            nightActivityId: activity.id,
          })
        ).unwrap();
        nextSavedNightLife[day._id] = activity.id;
        setSavedNightLifeByDayId({ ...nextSavedNightLife });
      }

      setCompleted(true);
    } catch (err) {
      setSavedHotelsByDayId({ ...nextSavedHotels });
      setSavedActivitiesByDayId({ ...nextSavedActivities });
      setSavedNightLifeByDayId({ ...nextSavedNightLife });
      throw err;
    }
  };

  const handleRestart = () => {
    setStep(1);
    setBasics(null);
    setDays([]);
    setCityByDayId({});
    setCityNameByDayId({});
    setSelectedHotelsByDayId({});
    setSelectedActivitiesByDayId({});
    setSelectedNightLifeByDayId({});
    setSavedHotelsByDayId({});
    setSavedActivitiesByDayId({});
    setSavedNightLifeByDayId({});
    setCompleted(false);
  };

  if (completed && basics) {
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

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-5 text-center md:px-10">
          <div className="w-full rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
            <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Completed
            </div>
            <h1 className="bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500 bg-clip-text text-4xl font-extrabold text-transparent md:text-5xl">
              Trip Ready
            </h1>
            <p className="mt-4 text-sm text-slate-200/80 md:text-base">
              Your trip has been created and updated with cities, hotels, and activities.
            </p>

            <div className="mt-6 text-sm text-slate-200/85">
              <div>
                Trip ID: <span className="font-semibold text-white">{basics.tripId}</span>
              </div>
              <div className="mt-1">
                Days: <span className="font-semibold text-white">{sortedDays.length || basics.dayCount}</span>
              </div>
            </div>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to={`/trips/${basics.tripId}`}
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-2.5 font-semibold text-slate-900 shadow-lg shadow-cyan-500/25 transition hover:scale-[1.01]"
              >
                Open Trip
              </Link>
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-2.5 font-semibold text-white transition hover:bg-white/10"
              >
                Plan Another
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!basics || step === 1) {
    return (
      <TripBasicsStep
        onNext={(payload) => {
          setBasics(payload);
          setStep(2);
        }}
        stepIndex={1}
        totalSteps={totalSteps}
      />
    );
  }

  if (step === 2) {
    return (
      <CityStep
        tripId={basics.tripId}
        dayCount={basics.dayCount}
        countryId={basics.countryId}
        countryName={basics.countryName}
        onBack={() => setStep(1)}
        onNext={({ days: nextDays, cityByDayId: nextCityByDayId, cityNameByDayId: nextCityNameByDayId }) => {
          setDays(nextDays);
          setCityByDayId(nextCityByDayId);
          setCityNameByDayId(nextCityNameByDayId);
          setSelectedHotelsByDayId({});
          setSelectedActivitiesByDayId({});
          setSelectedNightLifeByDayId({});
          setSavedHotelsByDayId({});
          setSavedActivitiesByDayId({});
          setSavedNightLifeByDayId({});
          setStep(3);
        }}
        stepIndex={2}
        totalSteps={totalSteps}
      />
    );
  }

  if (step === 3 && canEnterStep3) {
    return (
      <HotelStep
        tripId={basics.tripId}
        days={sortedDays}
        cityByDayId={cityByDayId}
        cityNameByDayId={cityNameByDayId}
        selectedHotelsByDayId={selectedHotelsByDayId}
        onSelectHotel={handleSelectHotel}
        onBack={() => setStep(2)}
        onNext={() => setStep(4)}
        stepIndex={3}
        totalSteps={totalSteps}
      />
    );
  }

  if (step === 4 && canEnterStep3) {
    return (
      <ActivitiesStep
        tripId={basics.tripId}
        days={sortedDays}
        cityByDayId={cityByDayId}
        cityNameByDayId={cityNameByDayId}
        selectedActivitiesByDayId={selectedActivitiesByDayId}
        onSelectActivity={handleSelectActivity}
        onBack={() => setStep(3)}
        onNext={() => setStep(5)}
        stepIndex={4}
        totalSteps={totalSteps}
      />
    );
  }

  if (step === 5 && canEnterStep3) {
    return (
      <NightLifeStep
        tripId={basics.tripId}
        days={sortedDays}
        cityByDayId={cityByDayId}
        cityNameByDayId={cityNameByDayId}
        selectedNightLifeByDayId={selectedNightLifeByDayId}
        onSelectNightLife={handleSelectNightLife}
        onBack={() => setStep(4)}
        onFinish={handleComplete}
        stepIndex={5}
        totalSteps={totalSteps}
      />
    );
  }

  return null;
}
