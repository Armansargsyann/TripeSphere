import { Image } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState, type ChangeEvent } from "react";
import { useAppDispatch } from "../../../../app/hooks";
import type { ITrip } from "../../../../types/tripes";
import { uploadTripCover } from "../../../../features/Tripes/TripeApi";
import getImageSrc from "../../../../utils/getImageSrc";


export default function TripCoverUploader({ trip }: { trip: ITrip }) {
  const dispatch = useAppDispatch();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [pending, setPending] = useState(false);

  const openPicker = () => {
    if (pending) return;
    fileRef.current?.click();
  };

  const onFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPending(true);
    try {
      await dispatch(uploadTripCover({ id: trip._id, file })).unwrap();
    } finally {
      setPending(false);
      e.target.value = "";
    }
  };

  return (
    <button
      type="button"
      onClick={openPicker}
      disabled={pending}
      className="group relative h-48 w-full cursor-pointer overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40 disabled:cursor-not-allowed"
      aria-busy={pending}
    >
      {trip.coverImage ? (
        <motion.img
          src={getImageSrc(trip.coverImage, "/fonBody.jpg")}
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          alt={trip.title}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-slate-800 text-slate-400">
          No cover image
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

   
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileHover={{ opacity: 1, y: 0 }}
        className="absolute bottom-3 right-3 flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-200 shadow-lg"
      >
        <Image className="h-4 w-4" />
        {pending ? "Uploading..." : "Change Cover"}
      </motion.div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onFileChange}
      />
    </button>
  );
}
