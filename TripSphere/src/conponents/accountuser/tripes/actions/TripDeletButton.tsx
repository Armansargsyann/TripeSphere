import { Trash2 } from "lucide-react";
import { useAppDispatch } from "../../../../app/hooks";
import { deleteTrip } from "../../../../features/Tripes/TripeApi";
import { useState } from "react";


export default function TripDeleteButton({ tripId }: { tripId: string }) {
  const dispatch = useAppDispatch();
  const [pending, setPending] = useState(false);

  const confirmDelete = async () => {
    if (pending) return;
    const ok = window.confirm("Are you sure you want to delete this trip?");
    if (!ok) return;

    setPending(true);
    try {
      await dispatch(deleteTrip(tripId)).unwrap();
    } finally {
      setPending(false);
    }
  };

  return (
    <button
      onClick={confirmDelete}
      disabled={pending}
      className="inline-flex items-center gap-1 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-300 transition hover:bg-red-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300/40 disabled:cursor-not-allowed disabled:opacity-70"
    >
      <Trash2 className="h-3.5 w-3.5" />
      {pending ? "Deleting..." : "Delete"}
    </button>
  );
}
