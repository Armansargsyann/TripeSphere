import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { ICountry } from "../types/countries&citys";
import { useAppDispatch } from "../app/hooks";
import { gettopCountres } from "../features/User/Adminconfig/AdminconfigApi";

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

  if (countries.length < 1) return null;

  const [featured, ...others] = countries;

  return (
    <section className="w-full max-w-6xl mx-auto py-12 px-4">

      {/* TITLE */}
      <div className="text-left mb-10">
        <h2 className="
          text-4xl md:text-5xl font-black 
          bg-gradient-to-r from-cyan-300 to-purple-500
          bg-clip-text text-transparent
        ">
          Popular Places
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* ⭐ FEATURED LEFT CARD */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="
            bg-gradient-to-b from-slate-900 to-slate-950
            rounded-3xl p-6 
            shadow-[0_18px_70px_rgba(0,0,0,0.55)]
          "
        >
          <h3 className="text-3xl font-bold text-white mb-2">
            {featured.name}
          </h3>

          <div className="mb-4 text-yellow-400 text-xl">⭐ ⭐ ⭐</div>

          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src={featured.images?.[0]}
              className="w-full h-[300px] object-cover"
            />
          </div>
        </motion.div>

        {/* 4 SMALL CARDS RIGHT */}
        <div className="grid grid-cols-2 gap-5 content-start">
          {others.map((country) => (
            <motion.div
              key={country._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="
                rounded-2xl overflow-hidden 
                shadow-[0_12px_40px_rgba(0,0,0,0.55)]
                bg-slate-900/80
                hover:scale-[1.04] transition-all duration-300
              "
            >
              <img
                src={country.images?.[0]}
                className="h-[150px] w-full object-cover"
              />
              <div className="p-4">
                <p className="text-white font-bold text-lg">{country.name}</p>
                <p className="text-white/60 text-sm">{country.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
