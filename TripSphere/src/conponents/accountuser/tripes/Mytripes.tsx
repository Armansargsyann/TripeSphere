import { useEffect, useState } from "react";
import { Loader2, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { getMyTrips } from "../../../features/Tripes/TripeApi";
import CreateTripModal from "./CreatTripModal";
import TripCard from "./TripCard";
import type { ITrip } from "../../../types/tripes";
import LoadingSpinner from "../../../ForStyles/Loadingspiner";

export default function MyTrips() {
  const dispatch = useAppDispatch();
  const tripeState = useAppSelector((s) => s.tripes);
  const [showCreate, setShowCreate] = useState(false);

  const trips = Array.isArray(tripeState?.trips) ? tripeState.trips : [];
  const loading = tripeState?.loading || false;
  const error = tripeState?.error || null;

  useEffect(() => {
    dispatch(getMyTrips());
  }, [dispatch]);

  return (
    <section className="relative min-h-screen bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-32 h-80 w-80 bg-cyan-500/25 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 h-96 w-96 bg-purple-500/25 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-10 py-10 space-y-10 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-300 via-sky-300 to-purple-400 text-transparent bg-clip-text">
              Your Trips
            </h1>
            <p className="text-slate-300 mt-2 text-sm md:text-base max-w-lg">
              Manage your adventures. Add covers, toggle privacy and explore
              your trips timeline.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {loading && trips.length > 0 ? (
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200/90">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-cyan-300" />
                Updating...
              </div>
            ) : null}
            <button
              onClick={() => setShowCreate(true)}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-2.5 font-semibold text-slate-900 shadow-[0_12px_40px_rgba(16,185,129,0.45)] transition hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60"
            >
              <Plus className="h-4 w-4" />
              New Trip
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <StatBox label="Total Trips" value={trips.length} color="white" />
          <StatBox
            label="Public Trips"
            value={trips.filter((t: ITrip) => !t.isPrivate).length}
            color="emerald"
          />
          <StatBox
            label="Private Trips"
            value={trips.filter((t: ITrip) => t.isPrivate).length}
            color="cyan"
          />
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-xl border border-red-600/40 bg-red-900/20 px-4 py-2 text-sm text-red-400"
          >
            {error}
          </p>
        ) : null}

        {loading && trips.length === 0 ? (
          <LoadingSpinner />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {trips.map((trip) => (
              <TripCard key={trip._id} trip={trip} />
            ))}

            {trips.length === 0 && (
              <div className="col-span-full text-center py-20">
                <p className="text-slate-500 text-lg">You have no trips yet.</p>
                <button
                  onClick={() => setShowCreate(true)}
                  className="mt-4 rounded-xl bg-cyan-500/20 px-6 py-2 text-cyan-300 transition hover:bg-cyan-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50"
                >
                  Create Your First Trip
                </button>
              </div>
            )}
          </motion.div>
        )}
      </div>

      {showCreate && <CreateTripModal onClose={() => setShowCreate(false)} />}
    </section>
  );
}

function StatBox({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 shadow-xl">
      <p className="text-xs text-slate-400">{label}</p>
      <p
        className={`text-2xl font-bold ${
          color === "white"
            ? "text-white"
            : color === "emerald"
            ? "text-emerald-400"
            : "text-cyan-400"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
