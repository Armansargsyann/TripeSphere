import { Globe2, Lock } from "lucide-react";
import { useAppDispatch } from "../../../../app/hooks";
import { toggleTripPrivacy } from "../../../../features/Tripes/TripeApi";
import type { ITrip } from "../../../../types/tripes";
import { useState } from "react";


export default function TripPrivacyToggle({ trip }: { trip: ITrip }) {
  const dispatch = useAppDispatch();
  const [pending, setPending] = useState(false);

  const handleToggle = async () => {
    if (pending) return;
    setPending(true);
    try {
      await dispatch(toggleTripPrivacy(trip._id)).unwrap();
    } finally {
      setPending(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={pending}
      aria-pressed={trip.isPrivate}
      className={[
        "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 disabled:cursor-not-allowed disabled:opacity-70",
        trip.isPrivate
          ? "border-amber-400/40 bg-slate-800 text-amber-300 hover:bg-slate-700"
          : "border-emerald-400/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20",
      ].join(" ")}
    >
      {trip.isPrivate ? (
        <>
          <Lock className="h-3 w-3" /> Private
        </>
      ) : (
        <>
          <Globe2 className="h-3 w-3" /> Public
        </>
      )}
    </button>
  );
}
