import { useEffect, useState } from "react";
import { getCityById, updateCity, deleteCityPhoto } from "../../../features/Cities/CitiesAPI";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { Loader2, Trash2 } from "lucide-react";
import getImageSrc from "../../../utils/getImageSrc";

export default function EditCity({ id, goBack }: { id: string; goBack: () => void }) {
  const dispatch = useAppDispatch();
  const { selectedCity, loadingUpdate, loadingDeletePhoto } = useAppSelector((s) => s.citySlice);

  const [desc, setDesc] = useState("");
  const [files, setFiles] = useState<FileList | null>(null);

  useEffect(() => {
    dispatch(getCityById(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (selectedCity) {
      setDesc(selectedCity.description);
    }
  }, [selectedCity]);

  const handleUpdate = () => {
    const fd = new FormData();
    if (desc.trim()) {
      fd.append("description", desc);
    }
    if (files && files.length > 0) {
      Array.from(files).forEach((file) => fd.append("city", file));
    }
    dispatch(updateCity({ id, formData: fd }));
  };

  return (
    <div className="space-y-5">

      <button onClick={goBack} className="text-slate-400 text-sm">← Back</button>

      {!selectedCity ? (
        <Loader2 className="w-5 h-5 animate-spin" />
      ) : (
        <div>
          <textarea
            className="w-full bg-slate-900 p-3 rounded-xl text-white mb-3"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />

          <input
            type="file"
            multiple
            onChange={(e) => setFiles(e.target.files)}
            className="w-full bg-slate-900 p-3 rounded-xl text-white mb-5"
          />

          <button
            onClick={handleUpdate}
            className="px-5 py-2 bg-amber-500 rounded-xl text-black"
          >
            {loadingUpdate ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save Changes"}
          </button>

          <div className="mt-8 space-y-3">
            <h3 className="text-white font-semibold">Images</h3>

            {selectedCity.images.map((img) => (
              <div key={img} className="flex items-center gap-3">
                <img
                  src={getImageSrc(img, "/jpg1.jpg")}
                  alt=""
                  className="h-20 w-20 rounded-xl object-cover"
                />

                <button
                  onClick={() => dispatch(deleteCityPhoto({ id, filename: img }))}
                  className="px-3 py-2 bg-red-500/20 text-red-300 border border-red-500/40 rounded-xl text-xs flex items-center gap-1"
                >
                  {loadingDeletePhoto ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
