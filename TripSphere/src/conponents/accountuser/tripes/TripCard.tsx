import { motion } from "framer-motion";
import { CalendarRange, ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import type { ITrip } from "../../../types/tripes";
import TripPrivacyToggle from "./actions/TripPrivacyToggle";
import TripDeleteButton from "./actions/TripDeletButton";
import TripCoverUploader from "./actions/TripCoverUploader";
import TripDetailsPanel from "./TripDetailsPanel";

export default function TripCard({ trip }: { trip: ITrip }) {
  const dateLabel = `${trip.startDate?.slice(0, 10)} → ${trip.endDate?.slice(0, 10)}`;
  const [detailsOpen, setDetailsOpen] = useState(false);
  const panelId = useId();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900/90 shadow-[0_18px_60px_rgba(0,0,0,0.7)] transition hover:-translate-y-0.5 hover:border-cyan-300/30"
    >
      <TripCoverUploader trip={trip} />

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-white truncate">{trip.title}</h3>
            <p className="text-xs text-slate-400 mt-1 line-clamp-2">
              {trip.description}
            </p>
          </div>

          <TripPrivacyToggle trip={trip} />
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-300">
          <CalendarRange className="h-4 w-4 text-cyan-300" />
          {dateLabel}
        </div>

        <div className="mt-auto flex items-center justify-between pt-3">
          <button
            type="button"
            aria-expanded={detailsOpen}
            aria-controls={panelId}
            onClick={() => setDetailsOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40"
          >
            {detailsOpen ? "Hide details" : "View details"}
            <ChevronDown
              className={`h-4 w-4 transition-transform ${detailsOpen ? "rotate-180" : ""}`}
            />
          </button>

          <TripDeleteButton tripId={trip._id} />
        </div>

        <div
          id={panelId}
          aria-hidden={!detailsOpen}
          className={`overflow-hidden transition-all duration-300 ease-out ${
            detailsOpen ? "max-h-[900px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="pt-4">
            <TripDetailsPanel trip={trip} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
