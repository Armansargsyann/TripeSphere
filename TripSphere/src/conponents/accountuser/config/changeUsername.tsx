/* eslint-disable react-hooks/exhaustive-deps */
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { updateUsername } from "../../../features/User/UserAPI";
import { useEffect } from "react";
import { clearUserSuccess } from "../../../features/User/UserSlice";
import type { UpdateUsername } from "../../../types/user";

export default function ChangeUsername() {
  const dispatch = useAppDispatch();
  const { loading, error, successMessage } = useAppSelector((s) => s.userS);

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        dispatch(clearUserSuccess());
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<UpdateUsername>();

  const onSubmit = async (data: UpdateUsername) => {
    try {
      await dispatch(updateUsername(data)).unwrap();
      reset();
    } catch (err) {
      console.log("Username update failed:", err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-3 p-6 rounded-2xl bg-slate-900/60 border border-white/10 backdrop-blur-xl"
    >
      <h2 className="text-2xl font-bold mb-4">Change Username</h2>

      {successMessage && (
        <p className="text-emerald-400 bg-emerald-800/20 p-2 rounded-lg text-sm">
          {successMessage}
        </p>
      )}

      {error && (
        <p className="text-red-400 bg-red-700/20 p-2 rounded-lg text-sm">
          {error}
        </p>
      )}

      <input
        placeholder="New Username"
        className="w-full p-3 rounded-xl bg-slate-800 border border-white/10"
        {...register("username", { required: "New username is required" })}
      />
      {errors.username && (
        <p className="text-red-400">{errors.username.message}</p>
      )}

      <input
        type="password"
        placeholder="Password"
        className="w-full p-3 rounded-xl bg-slate-800 border border-white/10"
        {...register("password", {
          required: "Password is required",
        })}
      />
      {errors.password && (
        <p className="text-red-400">{errors.password.message}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className={`px-6 py-2 bg-indigo-500 rounded-xl w-full shadow-lg transition 
        ${loading ? "opacity-50 cursor-not-allowed" : "hover:scale-105"}`}
      >
        {loading ? "Updating..." : "Update Username"}
      </button>
    </form>
  );
}
