import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";

import { Loader2 } from "lucide-react";
import { createCity } from "../../../features/Cities/CitiesAPI";

export default function AddCity() {
  const dispatch = useAppDispatch();
const { loadingCreate, errorCreate } = useAppSelector(s => s.citySlice);


  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [countryName, setCountryName] = useState("");
  const [images, setImages] = useState<File[] >([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("name", name);
    fd.append("description", desc);
    fd.append("countryName", countryName);

   if (images) {
  Array.from(images).forEach((img) => fd.append("city", img));
}


    dispatch(createCity(fd));
  };

  return (

    
    <form onSubmit={handleSubmit} className="space-y-5 max-w-lg">

{errorCreate && (
  <p className="text-red-400 text-sm mt-2">{errorCreate}</p>
)}

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="City name"
        className="w-full bg-slate-900 p-3 rounded-xl text-white"
      />

      <textarea
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        placeholder="Description"
        className="w-full bg-slate-900 p-3 rounded-xl text-white"
      />

      <input
        type="text"
        value={countryName}
        onChange={(e) => setCountryName(e.target.value)}
        placeholder="Country Name"
        className="w-full bg-slate-900 p-3 rounded-xl text-white"
      />

      <input
        onChange={(e) => setImages(Array.from(e.target.files || []))}
        type="file"
        multiple
      />

      <button
        type="submit"
        className="px-5 py-2 bg-green-500 rounded-xl text-black font-semibold"
      >
        {loadingCreate ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          "Add City"
        )}
      </button>
    </form>
  );
}
