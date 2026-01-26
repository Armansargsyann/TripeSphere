import { motion } from "framer-motion";
import type { ITrip } from "../../../../types/tripes";
import getImageSrc from "../../../../utils/getImageSrc";


export default function TripHeader({ trip }: { trip: ITrip }) {
  return (
    <div className="relative h-72 w-full overflow-hidden md:h-80">
      {trip.coverImage ? (
        <motion.img
          src={getImageSrc(trip.coverImage, "/fonBody.jpg")}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
          alt={trip.title}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-slate-800">
          <span className="text-sm text-slate-300">No cover image</span>
        </div>
      )}
  
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-10 md:right-10">
        <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow md:text-4xl">
          {trip.title}
        </h1>
        <p className="mt-2 text-sm text-slate-200/90">
          {trip.startDate} → {trip.endDate}
        </p>
      </div>
    </div>
  );
}
