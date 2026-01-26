import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import {
  updateUsername,
  updateProfilePhoto,
} from "../../../../features/User/UserAPI";
import type { UpdateUsername } from "../../../../types/user";
import { Loader2, Upload, CheckCircle2, AlertTriangle, User2 } from "lucide-react";
import getImageSrc from "../../../../utils/getImageSrc";

export default function ProfileSettings() {
  const dispatch = useAppDispatch();
  const { loading, error, successMessage, user } = useAppSelector((s) => s.userS);

  const [preview, setPreview] = useState<string | null>(user?.avatar || null);
  const [localSuccess, setLocalSuccess] = useState<string | null>(null);

  const displayName = useMemo(() => user?.username || "User", [user?.username]);
  const role = useMemo(() => user?.role || "member", [user?.role]);

  useEffect(() => {
    setPreview(user?.avatar || null);
  }, [user?.avatar]);

  useEffect(() => {
    if (!successMessage) return;
    setLocalSuccess(successMessage);
    const t = setTimeout(() => setLocalSuccess(null), 2500);
    return () => clearTimeout(t);
  }, [successMessage]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateUsername>();

  const onSubmit = (data: UpdateUsername) => {
    dispatch(updateUsername(data));
    reset();
  };

  const uploadAvatar = (file: File) => {
    const fd = new FormData();
    fd.append("avatar", file);
    dispatch(updateProfilePhoto(fd));
  };

  return (
    <div className="relative">
      {/* soft glow */}
      <div className="pointer-events-none absolute -inset-6 opacity-60 blur-3xl bg-[radial-gradient(circle_at_20%_10%,rgba(99,102,241,0.35),transparent_55%),radial-gradient(circle_at_85%_20%,rgba(34,211,238,0.28),transparent_55%),radial-gradient(circle_at_35%_90%,rgba(168,85,247,0.22),transparent_60%)]" />

      <div className="relative rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-xl shadow-[0_25px_90px_rgba(0,0,0,0.55)] p-6 md:p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              Profile Settings
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Update your avatar and username securely.
            </p>
          </div>

          <span className="shrink-0 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs text-slate-200 ring-1 ring-white/10">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {role}
          </span>
        </div>

        {/* Alerts */}
        <div className="mt-5 space-y-3">
          {localSuccess ? (
            <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-3 text-emerald-100">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="text-sm leading-relaxed">
                <div className="font-semibold">Saved</div>
                <div className="text-emerald-100/80">{localSuccess}</div>
              </div>
            </div>
          ) : null}

          {error ? (
            <div className="flex items-start gap-3 rounded-2xl border border-red-400/20 bg-red-500/10 p-3 text-red-100">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="text-sm leading-relaxed">
                <div className="font-semibold">Something went wrong</div>
                <div className="text-red-100/80">{error}</div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Profile Row */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6">
          {/* Avatar block */}
          <div className="rounded-3xl bg-white/5 border border-white/10 p-5">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-white/5 ring-1 ring-white/10 flex items-center justify-center">
                <User2 className="h-5 w-5 text-slate-200" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-white truncate">{displayName}</p>
                <p className="text-xs text-slate-400">Avatar & identity</p>
              </div>
            </div>

            <div className="mt-5 flex flex-col items-center gap-4">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-400/40 via-indigo-400/40 to-fuchsia-400/40 blur-lg opacity-70" />
                <div className="relative w-28 h-28 rounded-full overflow-hidden ring-1 ring-white/15 bg-slate-800">
                  {preview ? (
                    <img
                      src={getImageSrc(preview, "/default-avatar.png")}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                      No Photo
                    </div>
                  )}

                  {/* hover overlay */}
                  <div className="absolute inset-0 bg-black/45 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <Upload className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>

              <label className="w-full cursor-pointer rounded-2xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-slate-200 text-center hover:bg-white/10 transition">
                Change photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;

                    // local preview
                    const url = URL.createObjectURL(file);
                    setPreview(url);

                    uploadAvatar(file);
                  }}
                />
              </label>

              <p className="text-xs text-slate-400 text-center">
                JPG/PNG up to a few MB.
              </p>
            </div>
          </div>

          {/* Form block */}
          <div className="rounded-3xl bg-white/5 border border-white/10 p-5">
            <h3 className="text-lg font-bold text-white">Change username</h3>
            <p className="mt-1 text-sm text-slate-300">
              Confirm your password to apply changes.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
              {/* Username */}
              <div>
                <label className="text-xs text-slate-300">New username</label>
                <input
                  {...register("username", {
                    required: "Username is required",
                    minLength: { value: 3, message: "Minimum 3 characters" },
                  })}
                  placeholder="e.g. arman_s"
                  className="mt-1 w-full rounded-2xl bg-slate-900/70 border border-white/10 px-4 py-3 text-white placeholder:text-white/35 outline-none focus:ring-2 focus:ring-cyan-400/40 focus:border-cyan-400/30 transition"
                />
                {errors.username ? (
                  <p className="mt-1 text-xs text-red-300">
                    {errors.username.message}
                  </p>
                ) : null}
              </div>

              {/* Password */}
              <div>
                <label className="text-xs text-slate-300">
                  Password to confirm
                </label>
                <input
                  type="password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: { value: 3, message: "Minimum 3 characters" },
                  })}
                  placeholder="••••••••"
                  className="mt-1 w-full rounded-2xl bg-slate-900/70 border border-white/10 px-4 py-3 text-white placeholder:text-white/35 outline-none focus:ring-2 focus:ring-indigo-400/35 focus:border-indigo-400/30 transition"
                />
                {errors.password ? (
                  <p className="mt-1 text-xs text-red-300">
                    {errors.password.message}
                  </p>
                ) : null}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-3 font-semibold text-slate-900 shadow-lg shadow-cyan-500/20 hover:scale-[1.01] transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="inline-flex items-center justify-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Updating…
                  </span>
                ) : (
                  "Update username"
                )}
              </button>

              <p className="text-xs text-slate-400 text-center">
                This helps keep your account secure.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
