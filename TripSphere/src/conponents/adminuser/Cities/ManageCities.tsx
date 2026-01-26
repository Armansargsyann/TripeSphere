import { useState } from "react";
;
import AddCity from "./AddCity";
import EditCity from "./EditCity";
import CityList from "./CityList";


export default function ManageCities() {
  const [view, setView] = useState<"list" | "add" | "edit">("list");
  const [editId, setEditId] = useState<string | null>(null);

  const openEdit = (id: string) => {
    setEditId(id);
    setView("edit");
  };

  return (
    <div className="space-y-8">

     
      <div className="flex gap-3">
        <button
          className={`px-4 py-2 rounded-xl text-sm 
            ${view === "list" ? "bg-cyan-500 text-black" : "bg-slate-800 text-slate-300"}`}
          onClick={() => setView("list")}
        >
          All Cities
        </button>

        <button
          className={`px-4 py-2 rounded-xl text-sm 
            ${view === "add" ? "bg-green-500 text-black" : "bg-slate-800 text-slate-300"}`}
          onClick={() => setView("add")}
        >
          Add City
        </button>
      </div>

      
      {view === "list" && <CityList onEdit={openEdit} />}
      {view === "add" && <AddCity />}
      {view === "edit" && editId && <EditCity id={editId} goBack={() => setView("list")} />}
    </div>
  );
}
