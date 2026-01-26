import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Loader2, MapPinned } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import { getMyTrips } from "../../../../features/Tripes/TripeApi";
import TripDetails from "./TripDetails";


export default function TripDetailsPage() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { trips, loading } = useAppSelector((s) => s.tripes);

  useEffect(() => {
    if (!trips.length) dispatch(getMyTrips());
  }, [dispatch, trips.length]);

  const trip = trips.find((t) => t._id === id);

  if (loading && !trip) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 pt-24 text-white">
        <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-200/90">
          <Loader2 className="h-4 w-4 animate-spin text-cyan-300" />
          Loading trip details...
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 pt-24 text-white">
        <div className="max-w-md rounded-3xl border border-white/10 bg-slate-900/60 p-6 text-center shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <MapPinned className="h-5 w-5 text-cyan-300" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-white">Trip not found</h2>
          <p className="mt-2 text-sm text-slate-300">
            We could not find this trip in your account.
          </p>
        </div>
      </div>
    );
  }

  return <TripDetails trip={trip} />;
}
