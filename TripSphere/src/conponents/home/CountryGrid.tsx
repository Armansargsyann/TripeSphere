import { useEffect, useMemo, useState } from "react";
import { useAppDispatch } from "../../app/hooks";
import type { ICountry } from "../../types/countries&citys";
import { gettopCountres } from "../../features/Adminconfig/AdminconfigApi";
import CountryCard from "./CountryCard";

export default function CountryGrid() {
  const dispatch = useAppDispatch();
  const [countries, setCountries] = useState<ICountry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await dispatch(gettopCountres()).unwrap();
        setCountries(res);
      } catch (error) {
        console.error("Failed to load countries:", error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [dispatch]);

  const visibleCountries = useMemo(
    () => countries.slice(0, 12),
    [countries],
  );

  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-48 rounded-2xl border border-white/10 bg-white/5"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {visibleCountries.map((country) => (
        <CountryCard
          key={country._id}
          name={country.name}
          description={country.description}
          images={country.images || []}
        />
      ))}
    </div>
  );
}
