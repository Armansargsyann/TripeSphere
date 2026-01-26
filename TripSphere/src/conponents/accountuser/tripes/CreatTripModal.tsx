import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { useForm } from "react-hook-form";
import { createTrip } from "../../../features/Tripes/TripeApi";
import { giveCountryId } from "../../../features/Adminconfig/AdminconfigSlice";
import type { ICreateTripe } from "../../../types/tripes";
import { useEffect } from "react";
import { gettopCountres } from "../../../features/Adminconfig/AdminconfigApi";

export default function CreateTripModal({ onClose }: { onClose: () => void }) {
  const dispatch = useAppDispatch();
  const { currentCountry } = useAppSelector((s) => s.adminconfig);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ICreateTripe>();

  const countryName = watch("countryName");

  useEffect(() => {
    if (countryName) {
      dispatch(giveCountryId(countryName));
    }
  }, [countryName]);

  useEffect(() => {
    if (currentCountry?._id) {
      console.log("Setting countryId in form:", currentCountry._id);
      setValue("countryId", currentCountry._id);
    }
  }, [currentCountry]);
  useEffect(() => {
    dispatch(gettopCountres());
  }, []);
  console.log("Current Country in Modal:", currentCountry);
  const onSubmit = (data: ICreateTripe) => {
    console.log("Current Country in Modal:", currentCountry);
    dispatch(createTrip(data));
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="
          relative w-full max-w-lg px-7 py-8
          bg-slate-900/80 border border-white/10
          rounded-3xl shadow-[0_0_60px_rgba(0,255,255,0.25)]
          backdrop-blur-2xl
        "
      >
        <h2 className="text-2xl font-extrabold mb-5 text-white">
          Create a New Trip ✈️
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <input
            className="trip-input"
            placeholder="Trip Title"
            {...register("title", { required: "Title is required" })}
          />

          {errors.title && (
            <p className="text-sm text-red-400">{errors.title.message}</p>
          )}
          <textarea
            className="trip-input min-h-[90px]"
            placeholder="Trip Description"
            {...register("description", {
              required: "Description is required",
              minLength: { value: 10, message: "Minimum 10 characters" },
            })}
          />

          <div className="grid grid-cols-2 gap-4">
            {errors.startDate && (
              <p className="text-sm text-red-400">{errors.startDate.message}</p>
            )}
            {errors.endDate && (
              <p className="text-sm text-red-400">{errors.endDate.message}</p>
            )}
            <input
              type="date"
              className="trip-input"
              {...register("startDate", {
                required: "Start date is required",
                validate: (value) => {
                  const selectedDate = new Date(value);
                  const today = new Date();
                  today.setHours(0, 0, 0, 0);
                  selectedDate.setHours(0, 0, 0, 0);

                  return (
                    selectedDate >= today || "Start date cannot be in the past"
                  );
                },
              })}
            />
            <input
              type="date"
              className="trip-input"
              {...register("endDate", { required: true })}
            />
          </div>

          {errors.description && (
            <p className="text-sm text-red-400">{errors.description.message}</p>
          )}
          <input
            className="trip-input"
            placeholder="Country name"
            {...register("countryName", { required: "Country name required" })}
          />

          {currentCountry && (
            <p className="text-sm text-emerald-300">
              ✔ Match found: {currentCountry.name}
            </p>
          )}

          <input type="hidden" {...register("countryId")} />

          <div className="flex justify-end gap-4 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300 text-slate-900"
            >
              Create Trip
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
