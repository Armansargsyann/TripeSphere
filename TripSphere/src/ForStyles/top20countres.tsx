import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { ICountry } from "../types/countries&citys";
import { useAppDispatch } from "../app/hooks";
import { gettopCountres } from "../features/Adminconfig/AdminconfigApi";
import VortexBackground from "../conponents/common/VortexBackground";
import getImageSrc from "../utils/getImageSrc";

export default function Top20Countries() {
  const [countries, setCountries] = useState<ICountry[]>([]);
  const dispatch = useAppDispatch();
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await dispatch(gettopCountres()).unwrap();
        setCountries(res.slice(0, 5)); // 1 big + 4 small
      } catch (err) {
        console.error("Failed to fetch top countries:", err);
      }
    };
    fetchData();
  }, []);

  if (countries.length < 1) {
    return (
      <section className="relative mx-auto w-full max-w-6xl px-4 py-12">
        <VortexBackground />
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-[0_20px_70px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
          <div className="h-5 w-40 animate-pulse rounded-full bg-white/10" />
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-32 rounded-2xl border border-white/10 bg-white/5"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const [featured, ...others] = countries;
  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 py-12">
      <VortexBackground />
      <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-[0_22px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
        <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-white/70">
              <Sparkles className="h-3.5 w-3.5 text-cyan-200" />
              Top Destinations
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              Popular Places
            </h2>
            <p className="mt-2 text-sm text-slate-200/70">
              Handpicked highlights from the most loved countries.
            </p>
          </div>
          <div className="text-xs text-slate-200/70">
            Showing <span className="font-semibold text-white">{countries.length}</span> spots
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-[0_18px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/10 opacity-0 transition duration-200 group-hover:opacity-100" />
            <div className="relative">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-cyan-200/80">
                Featured
                <span className="rounded-full border border-white/10 bg-white/10 px-2 py-0.5 text-[10px] text-white/80">
                  Premium
                </span>
              </div>
              <h3 className="mt-3 text-3xl font-bold text-white">{featured.name}</h3>
              <p className="mt-2 text-sm text-slate-200/70">
                {featured.description || "Discover a curated blend of culture, cuisine, and atmosphere."}
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-200 ring-1 ring-amber-300/20">
                ⭐ Top rated
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
                <img
                  src={getImageSrc(featured.images?.[0], "/jpg1.jpg")}
                  className="h-[280px] w-full object-cover transition duration-200 group-hover:scale-[1.02]"
                  alt={featured.name}
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {others.map((country, idx) => (
              <motion.div
                key={country._id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 * idx }}
                className="group rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-[0_12px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 hover:border-cyan-300/40 hover:shadow-[0_18px_50px_rgba(0,0,0,0.5)]"
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={getImageSrc(country.images?.[0], "/jpg1.jpg")}
                    className="h-32 w-full object-cover transition duration-200 group-hover:scale-[1.03]"
                    alt={country.name}
                    loading="lazy"
                  />
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between">
                    <p className="truncate text-base font-semibold text-white">
                      {country.name}
                    </p>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-white/70">
                      Top
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-200/70">
                    {country.description || "A refined destination curated for unforgettable journeys."}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
