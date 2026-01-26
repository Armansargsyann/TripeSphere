import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import { adminKeyCheck } from "../../../../features/User/UserAPI";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import type { FormValues } from "../../../../types/foradmintypes";
import { useState } from "react";

export default function AdminAccess() {
  const dispatch = useAppDispatch();
  const { loading, error, successMessage } = useAppSelector(
    (s) => s.userS
  );
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    if (submitting) return;
    setSubmitting(true);
    try {
      await dispatch(adminKeyCheck(data)).unwrap();
      reset();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/80">
          <ShieldCheck className="h-5 w-5 text-amber-300" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Admin Access</h2>
          <p className="mt-1 text-sm text-slate-300">
            Enter the admin token provided by the platform owner.
          </p>
        </div>
      </div>

      {successMessage ? (
        <div className="flex items-start gap-2 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-3 text-sm text-emerald-200">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      ) : null}

      {error ? (
        <div role="alert" className="rounded-2xl border border-red-400/20 bg-red-500/10 p-3 text-sm text-red-200">
          {error}
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="text-xs font-medium text-slate-300">Admin Token</label>
          <input
            type="text"
            placeholder="Enter admin token"
            {...register("adminToken", {
              required: "Admin token is required",
              minLength: {
                value: 4,
                message: "Token must be at least 4 characters",
              },
            })}
            className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:ring-2 focus:ring-amber-300/40"
          />

          {errors.adminToken ? (
            <p className="mt-1 text-sm text-red-300">{errors.adminToken.message}</p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={loading || submitting}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 px-5 py-2.5 font-semibold text-slate-900 shadow-lg shadow-amber-500/25 transition hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/60 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading || submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Verifying...
            </>
          ) : (
            "Become Admin"
          )}
        </button>
      </form>
    </div>
  );
}
