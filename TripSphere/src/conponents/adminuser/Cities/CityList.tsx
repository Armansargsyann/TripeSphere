import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { getTopCities, deleteCity } from "../../../features/Cities/CitiesAPI";
import { Loader2, Trash2, Edit } from "lucide-react";
import getImageSrc from "../../../utils/getImageSrc";

export default function CityList({ onEdit }: { onEdit: (id: string) => void }) {
  const dispatch = useAppDispatch();
  const { cities, loadingFetch, loadingDelete } = useAppSelector((s) => s.citySlice);

  useEffect(() => {
    dispatch(getTopCities());
  }, [dispatch]);

  if (loadingFetch) {
    return (
      <div className="flex items-center gap-2 text-slate-400">
        <Loader2 className="w-5 h-5 animate-spin" /> Loading cities...
      </div>
    );
  }

  if (!cities.length) {
    return <p className="text-slate-400 text-sm">No cities found.</p>;
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {cities.map((city) => (
        <div
          key={city.id}
          className="p-5 rounded-2xl bg-slate-900 border border-white/10 shadow-lg"
        >
          <img
            src={getImageSrc(city.images?.[0], "/jpg1.jpg")}
            alt={city.name}
            className="h-40 w-full object-cover rounded-xl mb-3"
          />

          <h3 className="text-lg font-semibold text-white">{city.name}</h3>
          <p className="text-sm text-slate-400 mb-4">{city.description}</p>

          <div className="flex gap-3">
            <button
              onClick={() => onEdit(city.id)}
              className="px-3 py-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs flex items-center gap-1"
            >
              <Edit className="w-4 h-4" /> Edit
            </button>

            <button
              disabled={loadingDelete}
              onClick={() => dispatch(deleteCity(city.id))}
              className="px-3 py-2 rounded-xl bg-red-500/20 text-red-300 border border-red-500/40 text-xs flex items-center gap-1"
            >
              {loadingDelete ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
