import { useEffect, useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { deleteCountryPhoto, gettopCountres, updateCountry } from "../../../features/Adminconfig/AdminconfigApi";
import getImageSrc from "../../../utils/getImageSrc";

export default function EditCountry({ id, goBack }: { id: string; goBack: () => void }) {
  const dispatch = useAppDispatch();
  const { countries, loading } = useAppSelector((s) => s.adminconfig);
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState<FileList | null>(null);

  useEffect(() => {
    if (!countries.length) {
      dispatch(gettopCountres());
    }
  }, [countries.length, dispatch]);

  const country = countries.find((c) => c._id === id);

  useEffect(() => {
    if (country) {
      setDescription(country.description || "");
    }
  }, [country]);

  const handleUpdate = () => {
    const formData = new FormData();
    if (description.trim()) {
      formData.append("description", description.trim());
    }
    if (files && files.length > 0) {
      Array.from(files).forEach((file) => formData.append("country", file));
    }
    dispatch(updateCountry({ id, formData }));
  };

  if (!country) {
    return (
      <div className="flex items-center gap-2 text-slate-400">
        <Loader2 className="w-5 h-5 animate-spin" />
        Loading country...
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <button onClick={goBack} className="text-slate-400 text-sm">
        ← Back
      </button>

      <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
        <h3 className="text-lg font-semibold text-white">{country.name}</h3>
        <p className="text-xs text-slate-400">Update description or add images</p>

        <textarea
          className="mt-4 w-full rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-white"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
        />

        <div className="mt-4">
          <label className="text-xs text-slate-300">Add images</label>
          <input
            type="file"
            multiple
            onChange={(e) => setFiles(e.target.files)}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-slate-300"
          />
        </div>

        <button
          onClick={handleUpdate}
          disabled={loading}
          className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-4 py-2 text-slate-900 font-semibold"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save changes"}
        </button>
      </div>

      <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
        <h4 className="text-sm font-semibold text-white mb-3">Images</h4>
        <div className="grid grid-cols-2 gap-3">
          {country.images?.map((img) => (
            <div key={img} className="relative overflow-hidden rounded-xl border border-white/10">
              <img
                src={getImageSrc(img, "/jpg1.jpg")}
                alt=""
                className="h-28 w-full object-cover"
              />
              <button
                type="button"
                onClick={() => dispatch(deleteCountryPhoto({ id, filename: img }))}
                className="absolute bottom-2 right-2 rounded-lg bg-red-500/80 px-2 py-1 text-xs text-white flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" />
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
