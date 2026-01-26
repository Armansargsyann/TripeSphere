import { useEffect } from "react";
import { Loader2, Edit, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { deleteCountry, gettopCountres } from "../../../features/Adminconfig/AdminconfigApi";
import getImageSrc from "../../../utils/getImageSrc";

export default function CountryList({ onEdit }: { onEdit: (id: string) => void }) {
  const dispatch = useAppDispatch();
  const { countries, loading, error } = useAppSelector((s) => s.adminconfig);

  useEffect(() => {
    if (!countries.length) {
      dispatch(gettopCountres());
    }
  }, [countries.length, dispatch]);

  if (loading && !countries.length) {
    return (
      <div className="flex items-center gap-2 text-slate-400">
        <Loader2 className="w-5 h-5 animate-spin" /> Loading countries...
      </div>
    );
  }

  if (error && !countries.length) {
    return <p className="text-red-300 text-sm">{error}</p>;
  }

  if (!countries.length) {
    return <p className="text-slate-400 text-sm">No countries added yet.</p>;
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {countries.map((c) => (
        <div
          key={c._id}
          className="p-5 rounded-2xl bg-slate-900 border border-white/10 shadow-lg"
        >
          <img
            src={getImageSrc(c.images?.[0], "/jpg1.jpg")}
            alt={c.name}
            className="h-40 w-full object-cover rounded-xl mb-3"
          />

          <h3 className="text-lg font-semibold text-white">{c.name}</h3>
          <p className="text-sm text-slate-400 mb-4">{c.description}</p>

          <div className="flex gap-3">
            <button
              onClick={() => onEdit(c._id)}
              className="px-3 py-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs flex items-center gap-1"
            >
              <Edit className="w-4 h-4" /> Edit
            </button>

            <button
              onClick={() => dispatch(deleteCountry(c._id))}
              className="px-3 py-2 rounded-xl bg-red-500/20 text-red-300 border border-red-500/40 text-xs flex items-center gap-1"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
