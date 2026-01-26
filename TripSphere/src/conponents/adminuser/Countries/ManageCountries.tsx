import { useState } from "react";
import AddCountry from "./AddCountry";
import CountryList from "./CountryList";
import EditCountry from "./EditCountry";

export default function ManageCountries() {
  const [view, setView] = useState<"list" | "add" | "edit">("list");
  const [editId, setEditId] = useState<string | null>(null);

  const openEdit = (id: string) => {
    setEditId(id);
    setView("edit");
  };

  return (
    <div className="space-y-6">

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => setView("list")}
          className={`px-4 py-2 rounded-xl text-sm border ${
            view === "list"
              ? "bg-blue-500 text-white border-blue-400"
              : "bg-slate-800 border-slate-600 text-slate-300"
          }`}
        >
          View Countries
        </button>

        <button
          onClick={() => setView("add")}
          className={`px-4 py-2 rounded-xl text-sm border ${
            view === "add"
              ? "bg-green-500 text-white border-green-400"
              : "bg-slate-800 border-slate-600 text-slate-300"
          }`}
        >
          Add Country
        </button>
      </div>

      {/* Switch views */}
      {view === "list" && <CountryList onEdit={openEdit} />}
      {view === "add" && <AddCountry />}
      {view === "edit" && editId && <EditCountry id={editId} goBack={() => setView("list")} />}
    </div>
  );
}
