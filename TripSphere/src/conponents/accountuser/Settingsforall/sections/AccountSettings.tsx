
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Loader2, Search } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import { updatePassword } from "../../../../features/User/UserAPI";
import { Axios } from "../../../../configApp/axios-config";
import type { ApiResponse } from "../../../../types/ResponseType";
import type { ICity } from "../../../../types/city";

interface PasswordForm {
  oldPassword: string;
  newPassword: string;
}

export default function AccountSettings() {
  const dispatch = useAppDispatch();
  const { loading, error, successMessage } = useAppSelector(
    (s) => s.userS
  );
  const [cityQuery, setCityQuery] = useState("");
  const [cityResults, setCityResults] = useState<ICity[]>([]);
  const [cityLoading, setCityLoading] = useState(false);
  const [cityError, setCityError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<PasswordForm>();

  const onSubmit = (data: PasswordForm) => {
    dispatch(updatePassword(data));
    reset();
  };

  const logout = () => {
    localStorage.removeItem("Authorization");
    window.location.href = "/signin";
  };

  useEffect(() => {
    const trimmed = cityQuery.trim();
    if (!trimmed) {
      setCityResults([]);
      setCityError(null);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        setCityLoading(true);
        setCityError(null);
        const res = await Axios.get<ApiResponse<ICity[]>>("/city/search", {
          params: { name: trimmed },
        });
        setCityResults(res.data.payload.map((c) => ({ ...c, id: c._id })));
      } catch (err) {
        setCityError("Failed to search cities");
      } finally {
        setCityLoading(false);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [cityQuery]);

  const selectedCityLabel = useMemo(() => {
    if (!cityResults.length) return "No city selected";
    return "Select a city to see details";
  }, [cityResults.length]);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-2">Security</h2>
        <p className="text-sm text-slate-400">Keep your password up to date.</p>
      </div>

      {successMessage ? (
        <p className="text-green-400 text-sm">{successMessage}</p>
      ) : null}

      {error ? <p className="text-red-400 text-sm">{error}</p> : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="text-xs text-slate-300">Old password</label>
          <input
            type="password"
            placeholder="Old password"
            {...register("oldPassword", {
              required: "Old password is required",
              minLength: { value: 4, message: "Too short" },
            })}
            className="mt-1 w-full rounded-2xl bg-slate-950/60 border border-white/10 px-4 py-3 text-white"
          />
          {errors.oldPassword ? (
            <p className="text-red-400 text-xs mt-1">
              {errors.oldPassword.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="text-xs text-slate-300">New password</label>
          <input
            type="password"
            placeholder="New password"
            {...register("newPassword", {
              required: "New password is required",
              minLength: { value: 6, message: "Minimum 6 characters" },
            })}
            className="mt-1 w-full rounded-2xl bg-slate-950/60 border border-white/10 px-4 py-3 text-white"
          />
          {errors.newPassword ? (
            <p className="text-red-400 text-xs mt-1">
              {errors.newPassword.message}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 px-5 py-2.5 font-semibold text-slate-900 shadow-lg shadow-emerald-500/20"
          disabled={loading}
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Change password"}
        </button>
      </form>

      <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">City Explorer</h3>
            <p className="text-xs text-slate-400">Search cities to view details.</p>
          </div>
          <Search className="h-4 w-4 text-slate-400" />
        </div>

        <input
          value={cityQuery}
          onChange={(e) => setCityQuery(e.target.value)}
          placeholder="Search for a city..."
          className="mt-4 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-cyan-400/25"
        />

        <p className="mt-2 text-xs text-slate-400">{selectedCityLabel}</p>

        {cityLoading ? (
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-300">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Searching...
          </div>
        ) : null}

        {cityError ? (
          <p className="mt-3 text-xs text-red-300">{cityError}</p>
        ) : null}

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {cityResults.map((city) => (
            <div
              key={city.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <p className="text-sm font-semibold text-white">{city.name}</p>
              <p className="text-xs text-slate-400">{city.description || "No description"}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-2">
        <button
          onClick={logout}
          className="px-5 py-2 rounded-2xl bg-red-500/80 text-white"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
