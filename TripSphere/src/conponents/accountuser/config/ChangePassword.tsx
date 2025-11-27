/* eslint-disable react-hooks/exhaustive-deps */
import { useForm } from "react-hook-form";
import type { IdataForUpdatePassword } from "../../../types/user";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { updatePassword } from "../../../features/User/UserAPI";
import { useEffect } from "react";
import { clearUserSuccess } from "../../../features/User/UserSlice";

export default function ChangePassword() {
  const dispatch = useAppDispatch();
  const { loading, error, successMessage } = useAppSelector((s) => s.user);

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
  } = useForm<IdataForUpdatePassword>();

  const onSubmit = async (data: IdataForUpdatePassword) => {
    try {
      await dispatch(updatePassword(data)).unwrap();
      reset(); 
    } catch (err) {
      console.log("Password update failed:", err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-3 p-6 rounded-2xl bg-slate-900/60 border border-white/10 backdrop-blur-xl"
    >
      <h2 className="text-2xl font-bold mb-4">Change Password</h2>

      
      {successMessage && (
        <p className="text-emerald-400 bg-emerald-800/20 p-2 rounded-lg text-sm">
          {successMessage}  
          
        </p>
      )}

      {/* ERROR */}
      {error && (
        <p className="text-red-400 bg-red-700/20 p-2 rounded-lg text-sm">
          {error}
        </p>
      )}

      <input
        type="password"
        placeholder="Old Password"
        className="w-full p-3 rounded-xl bg-slate-800 border border-white/10"
        {...register("oldPassword", { required: "Old password is required" })}
      />
      {errors.oldPassword && (
        <p className="text-red-400">{errors.oldPassword.message}</p>
      )}

      <input
        type="password"
        placeholder="New Password"
        className="w-full p-3 rounded-xl bg-slate-800 border border-white/10"
        {...register("newPassword", {
          required: "New password is required",
          minLength: { value: 6, message: "Min 6 characters" },
        })}
      />
      {errors.newPassword && (
        <p className="text-red-400">{errors.newPassword.message}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className={`px-6 py-2 bg-indigo-500 rounded-xl w-full shadow-lg transition 
        ${loading ? "opacity-50 cursor-not-allowed" : "hover:scale-105"}`}
      >
        {loading ? "Updating..." : "Update Password"}
      </button>
    </form>
  );
}
