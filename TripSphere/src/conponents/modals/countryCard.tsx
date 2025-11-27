import { motion } from "framer-motion";
import {  useRef, useState } from "react";
import type { ICountry } from "../../types/countries&citys";

export const CountryCard = ({
  country,
  onCardClick,
}: {
  country: ICountry;
  onCardClick: (country: ICountry) => void;
}) => {
  const baseURL = import.meta.env.VITE_APP_DOMAIN;
  const images = country.images?.length
    ? country.images.map((img) => baseURL + img)
    : [`https://placehold.co/600x400/1a1a1a/FFFFFF?text=${country.name}`];

  const [index, setIndex] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const startRotation = () => {
    if (intervalRef.current) return;
    intervalRef.current = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 1200);
  };

  const stopRotation = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  return (
    <motion.div
      className="
        relative cursor-pointer rounded-3xl overflow-hidden
        bg-slate-900/40 border border-white/10 backdrop-blur-xl
        shadow-[0_10px_40px_rgba(0,0,0,0.55)]
        group
      "
      whileHover={{ scale: 1.05, y: -6 }}
      onHoverStart={startRotation}
      onHoverEnd={stopRotation}
      onClick={() => onCardClick(country)}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* animated image */}
      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="h-56 w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${images[index]})` }}
      />

      {/* soft overlay */}
      <div className="
        absolute inset-0 
        bg-gradient-to-t from-black/80 via-black/40 to-transparent
      " />

      {/* glowing backdrop */}
      <div className="
        absolute inset-0 
        opacity-0 group-hover:opacity-100 
        blur-2xl transition-all duration-700
        bg-gradient-to-br from-cyan-400/20 to-indigo-500/25
      " />

      {/* content */}
      <div className="absolute bottom-6 left-6 right-6 z-10">
        <h2 className="
          text-3xl font-extrabold 
          bg-gradient-to-r from-white via-white/90 to-white/70
          bg-clip-text text-transparent
          drop-shadow-[0_4px_12px_rgba(0,0,0,0.7)]
        ">
          {country.name}
        </h2>

        <p className="
          text-white/70 text-sm mt-1 line-clamp-2
          drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)]
        ">
          {country.description}
        </p>

        <button
          onClick={(e) => e.stopPropagation()}
          className="
            mt-4 px-4 py-2 rounded-xl font-semibold text-black
            bg-gradient-to-r from-cyan-400 to-blue-500 
            shadow-[0_4px_20px_rgba(0,200,255,0.5)]
            group-hover:shadow-cyan-300/70
            transition-all duration-300 
            hover:scale-[1.06]
          "
        >
          View Details
        </button>
      </div>

      {/* animated border */}
      <div
        className="
          absolute inset-0 rounded-3xl pointer-events-none
          border border-transparent
          group-hover:border-cyan-300/50
          transition-all duration-500
        "
      />
    </motion.div>
  );
};
