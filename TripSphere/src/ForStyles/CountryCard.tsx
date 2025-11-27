import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { IpropsForCountryCard } from "../types/countries&citys";

export default function CountryCard({ name, images, startIndex }: IpropsForCountryCard) {
  const [index, setIndex] = useState(startIndex ?? 0);

  useEffect(() => {
    if (!images || images.length <= 1) return;

    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 6000);

    return () => clearInterval(id);
  }, [images]);

  return (
    <motion.div
      whileHover={{ scale: 1.06 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="
        group relative rounded-3xl overflow-hidden
        bg-white/10 backdrop-blur-2xl
        border border-white/20
        shadow-[0_10px_40px_rgba(0,0,0,0.45)]
        hover:shadow-[0_18px_55px_rgba(0,0,0,0.65)]
        cursor-pointer
        w-[260px]
      "
    >
      {/* IMAGE */}
      <motion.img
        key={index}
        src={import.meta.env.VITE_APP_DOMAIN + images[index]}
        alt={name}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="
          h-[340px] w-[260px] object-cover
          group-hover:scale-110
          transition-all duration-[1200ms] ease-out
        "
      />

      {/* GLASS LIGHT SHINE ON HOVER */}
      <div
        className="
          absolute inset-0 opacity-0 
          group-hover:opacity-20
          bg-gradient-to-br from-white/20 to-transparent
          transition-all duration-700
        "
      />

      {/* BOTTOM DARK FADE */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-t
          from-black/70 via-black/30 to-transparent
          pointer-events-none
        "
      />

      {/* NAME */}
      <div className="absolute bottom-4 left-4 z-10">
        <h3
          className="
            text-2xl font-extrabold tracking-wide
            bg-gradient-to-r from-white to-white/70
            bg-clip-text text-transparent
            drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]
          "
        >
          {name}
        </h3>
      </div>

      {/* BORDER GLOW ON HOVER */}
      <div
        className="
          absolute inset-0 rounded-3xl pointer-events-none
          border border-transparent 
          group-hover:border-cyan-300/40
          group-hover:shadow-[0_0_20px_rgba(0,200,255,0.25)]
          transition-all duration-500
        "
      />
    </motion.div>
  );
}
