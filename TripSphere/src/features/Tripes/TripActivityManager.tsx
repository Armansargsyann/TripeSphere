import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  getTripActivities,
  createTripActivity,
  updateTripActivity,
  deleteTripActivity,
} from "./tripActivityApi";
import type { CreateTripActivityDTO, TripActivity } from "./tripActivityTypes";
import { Loader2, Plus, Trash2, Pencil, X, Check } from "lucide-react";
//import { getTopCities } from "../Cities/CitiesAPI";

type Props = {
  tripId: string;
  tripDayId: string;
  cityId: string; 
};

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string | null;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-slate-300">{label}</label>
      <div className="mt-1">{children}</div>
      {error ? <p className="mt-1 text-xs text-red-300">{error}</p> : null}
    </div>
  );
}

function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
      />
      <div className="relative w-full max-w-xl rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-[0_30px_120px_rgba(0,0,0,0.7)]">
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-xl p-2 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-slate-200" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export default function TripActivityManager({ tripId, tripDayId, cityId }: Props) {
  const dispatch = useAppDispatch();
  const { activities, loading, error } = useAppSelector((s) => s.tripActivity);
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [activityId, setActivityId] = useState("");
  const [notes, setNotes] = useState("");
  const [cost, setCost] = useState<string>("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [editTarget, setEditTarget] = useState<TripActivity | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  useEffect(() => {
    if (!tripDayId || !tripId) return;
    dispatch(getTripActivities({ tripDayId, cityId }));
  }, [dispatch, tripDayId, cityId, tripId]);

  const totalCost = useMemo(() => {
    return activities.reduce((sum, a) => sum + (a.cost || 0), 0);
  }, [activities]);
  const canAdd = Boolean(tripDayId.trim() && cityId.trim()) && !submitting;

  const resetForm = () => {
    setActivityId("");
    setNotes("");
    setCost("");
    setFormError(null);
  };
  const validate = (requireActivityId: boolean) => {
    if (requireActivityId && !tripDayId.trim()) return "tripDayId is required";
    if (requireActivityId && !cityId.trim()) return "cityId is required";
    if (requireActivityId && !activityId.trim()) return "activityId is required";
    // cost optional, but if provided must be number >= 0
    if (cost.trim() && (Number.isNaN(Number(cost)) || Number(cost) < 0))
      return "Cost must be a valid non-negative number";
    return null;
  };

  const onCreate = async () => {
    const v = validate(true);
    if (v) {
      setFormError(v);
      return;
    }

    const dto: CreateTripActivityDTO = {
      tripDayId,
      cityId,
      activityId: activityId.trim(),
      notes: notes.trim() || undefined,
      cost: cost.trim() ? Number(cost) : undefined,
    };

    setSubmitting(true);
    setFormError(null);
    try {
      await dispatch(createTripActivity(dto)).unwrap();
      setOpenCreate(false);
      resetForm();
    } catch (e) {
      const msg = typeof e === "string" ? e : (e as { message?: string })?.message;
      setFormError(msg || "Failed to create activity");
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (a: TripActivity) => {
    setEditTarget(a);
    setActivityId(a.activityId || a.activity?.id || "");
    setNotes(a.notes || "");
    setCost(typeof a.cost === "number" ? String(a.cost) : "");
    setFormError(null);
    setOpenEdit(true);
  };

  const onUpdate = async () => {
    if (!editTarget?._id) return;

    if (!notes.trim() && !cost.trim()) {
      setFormError("Update notes or cost");
      return;
    }

    const v = validate(false);
    if (v) {
      setFormError(v);
      return;
    }

    setSubmitting(true);
    setFormError(null);
    try {
      await dispatch(
        updateTripActivity({
          id: editTarget._id,
          data: {
            notes: notes.trim() || undefined,
            cost: cost.trim() ? Number(cost) : undefined,
           
          },
        })
      ).unwrap();

      setOpenEdit(false);
      setEditTarget(null);
      resetForm();
    } catch (e) {
      const msg = typeof e === "string" ? e : (e as { message?: string })?.message;
      setFormError(msg || "Failed to update activity");
    } finally {
      setSubmitting(false);
    }
  };

  const onDelete = async (id: string) => {
    const ok = window.confirm("Delete this activity?");
    if (!ok) return;

    try {
      setDeletingId(id);
      await dispatch(deleteTripActivity(id)).unwrap();
    } catch (e) {
      const msg = typeof e === "string" ? e : (e as { message?: string })?.message;
      window.alert(msg || "Failed to delete activity");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div
      className="rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-xl shadow-[0_20px_80px_rgba(0,0,0,0.55)] p-6"
      aria-busy={loading || submitting}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white">Trip Activities</h2>
          <p className="mt-1 text-sm text-slate-300">
            Manage day activities (notes, cost).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-2">
            <p className="text-xs text-slate-300">Total cost</p>
            <p className="text-lg font-bold text-white">${totalCost}</p>
          </div>

          <button
            onClick={() => {
              resetForm();
              setOpenCreate(true);
            }}
            disabled={!canAdd}
            className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-4 py-2.5 font-semibold text-slate-900 shadow-lg shadow-cyan-500/25 transition hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Plus className="w-5 h-5" />
            Add
          </button>
        </div>
      </div>
      {!tripDayId.trim() || !cityId.trim() ? (
        <p className="mt-3 text-xs text-amber-200/90">
          Select a valid day and city ID to manage activities.
        </p>
      ) : null}

      {/* Status */}
      <div className="mt-5">
        {error ? (
          <div role="alert" className="rounded-2xl border border-red-400/20 bg-red-500/10 p-3 text-red-200 text-sm">
            {error}
          </div>
        ) : null}

        {loading ? (
          <div className="mt-3 flex items-center gap-2 text-slate-300 text-sm">
            <Loader2 className="w-4 h-4 animate-spin" />
            Loading activities...
          </div>
        ) : null}
      </div>

      
      <div className="mt-6 space-y-3">
        {!loading && activities.length === 0 ? (
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6 text-slate-300 text-sm">
            No activities yet. Click <span className="text-white font-semibold">Add</span>{" "}
            to create the first one.
          </div>
        ) : null}

        {activities.map((a) => (
          <div
            key={a._id}
            className="rounded-2xl bg-white/5 border border-white/10 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="text-white font-semibold truncate">
                Activity ID:{" "}
                <span className="text-slate-200">{a.activityId ?? a.activity?.id}</span>
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1">
                  Cost: <span className="text-white font-semibold">${a.cost ?? 0}</span>
                </span>
                <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1">
                  Day: <span className="text-white font-semibold">{a.tripDayId ?? a.day}</span>
                </span>
                <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1">
                  City: <span className="text-white font-semibold">{a.cityId ?? cityId}</span>
                </span>
              </div>

              {a.notes ? (
                <p className="mt-2 text-sm text-slate-200/90 leading-relaxed">
                  {a.notes}
                </p>
              ) : (
                <p className="mt-2 text-sm text-slate-400">No notes</p>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => startEdit(a)}
                disabled={submitting || deletingId === a._id}
                className="inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-slate-200 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Pencil className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={() => onDelete(a._id)}
                disabled={submitting || deletingId === a._id}
                className="inline-flex items-center gap-2 rounded-xl bg-red-500/10 border border-red-400/20 px-3 py-2 text-red-200 transition hover:bg-red-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Trash2 className="w-4 h-4" />
                {deletingId === a._id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={openCreate}
        title="Create Activity"
        onClose={() => setOpenCreate(false)}
      >
        <div className="space-y-4">
          {formError ? (
            <div role="alert" className="rounded-2xl border border-red-400/20 bg-red-500/10 p-3 text-red-200 text-sm">
              {formError}
            </div>
          ) : null}

          <Field label="Activity ID" error={!activityId && formError ? formError : null}>
            <input
              value={activityId}
              onChange={(e) => setActivityId(e.target.value)}
              placeholder="e.g. museum_123"
              className="w-full rounded-2xl bg-slate-950/60 border border-white/10 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:ring-2 focus:ring-cyan-400/30"
            />
          </Field>

          <Field label="Notes (optional)">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              placeholder="Write a short note..."
              className="w-full resize-none rounded-2xl bg-slate-950/60 border border-white/10 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:ring-2 focus:ring-cyan-400/30"
            />
          </Field>

          <Field label="Cost (optional)">
            <input
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              placeholder="e.g. 50"
              className="w-full rounded-2xl bg-slate-950/60 border border-white/10 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:ring-2 focus:ring-cyan-400/30"
            />
          </Field>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setOpenCreate(false)}
              className="rounded-2xl bg-white/5 border border-white/10 px-4 py-2.5 text-slate-200 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25"
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              onClick={onCreate}
              className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-5 py-2.5 font-semibold text-slate-900 shadow-lg shadow-cyan-500/25 transition hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50 disabled:opacity-60"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  Create
                </>
              )}
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal
        open={openEdit}
        title="Edit Activity"
        onClose={() => {
          setOpenEdit(false);
          setEditTarget(null);
        }}
      >
        <div className="space-y-4">
          {formError ? (
            <div role="alert" className="rounded-2xl border border-red-400/20 bg-red-500/10 p-3 text-red-200 text-sm">
              {formError}
            </div>
          ) : null}

          <div className="rounded-2xl bg-white/5 border border-white/10 p-3 text-xs text-slate-300">
            Editing: <span className="text-white font-semibold">{editTarget?._id}</span>
          </div>

          <Field label="Activity ID">
            <input
              value={activityId}
              onChange={(e) => setActivityId(e.target.value)}
              className="w-full rounded-2xl bg-slate-950/60 border border-white/10 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:ring-2 focus:ring-indigo-400/30"
            />
          </Field>

          <Field label="Notes (optional)">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="w-full resize-none rounded-2xl bg-slate-950/60 border border-white/10 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:ring-2 focus:ring-indigo-400/30"
            />
          </Field>

          <Field label="Cost (optional)">
            <input
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              className="w-full rounded-2xl bg-slate-950/60 border border-white/10 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:ring-2 focus:ring-indigo-400/30"
            />
          </Field>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => {
                setOpenEdit(false);
                setEditTarget(null);
              }}
              className="rounded-2xl bg-white/5 border border-white/10 px-4 py-2.5 text-slate-200 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25"
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              onClick={onUpdate}
              className="inline-flex items-center gap-2 rounded-2xl bg-indigo-400 px-5 py-2.5 font-semibold text-slate-900 shadow-lg shadow-indigo-500/20 transition hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300/50 disabled:opacity-60"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  Save
                </>
              )}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
