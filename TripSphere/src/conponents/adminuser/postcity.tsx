import { useForm, type SubmitHandler } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type {
  IdataforpostCity,
  ImagePreview,
} from "../../types/countries&citys";
import { useEffect, useState } from "react";
import { useAppDispatch } from "../../app/hooks";
import { motion } from "framer-motion";
import { postCity } from "../../features/User/Adminconfig/AdminconfigApi";
import {
  UserIcon,
  GlobeAltIcon,
  PencilSquareIcon,
  ArrowUpTrayIcon,
} from "@heroicons/react/24/solid";

export default function AddCity() {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<IdataforpostCity>({ mode: "onTouched" });

  const [imagePreviews, setImagePreviews] = useState<ImagePreview[]>([]);
  const dispatch = useAppDispatch();

  const onSubmit: SubmitHandler<IdataforpostCity> = (data) => {
    dispatch(postCity(data));
  };

  const cityImages = watch("city");

  useEffect(() => {
    const cleanup = () =>
      imagePreviews.forEach((p) => URL.revokeObjectURL(p.url));

    if (cityImages && cityImages.length > 0) {
      const previews = Array.from(cityImages).map((file, i) => ({
        id: i,
        url: URL.createObjectURL(file),
      }));
      cleanup();
      setImagePreviews(previews);
      return cleanup;
    } else {
      cleanup();
      setImagePreviews([]);
    }
  }, [cityImages]);

  return (
    <section
      className="
      min-h-screen w-full 
      bg-gradient-to-br from-[#0A0F1E] via-[#101624] to-[#0A0F1E]
      flex justify-center items-start pt-24 pb-20 px-4
    "
    >
      <motion.div
        key="addCity"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="
          w-full max-w-lg 
          bg-white/10 
          backdrop-blur-2xl 
          rounded-3xl 
          p-10
          shadow-[0_20px_60px_rgba(0,0,0,0.45)]
          border border-white/10
          relative
        "
      >
        {/* Top glow line */}
        <div
          className="
          absolute top-0 left-0 w-full h-[3px] rounded-t-3xl
          bg-gradient-to-r from-purple-400 via-violet-400 to-cyan-300
          opacity-80
        "
        />

        <h2
          className="
            text-4xl font-extrabold text-center mb-8
            bg-gradient-to-r from-purple-300 to-cyan-300 
            bg-clip-text text-transparent
          "
        >
          {t("addCity")}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-7">
          {/* Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              {t("City Images")}
            </label>

            <div
              className="
              relative border-2 border-dashed border-gray-500/40 
              rounded-xl p-6 text-center 
              bg-black/10 backdrop-blur-xl
              hover:border-purple-400 transition cursor-pointer group
            "
            >
              {imagePreviews.length > 0 ? (
                <div className="flex flex-wrap gap-3 justify-center">
                  {imagePreviews.map((preview) => (
                    <img
                      key={preview.id}
                      src={preview.url}
                      className="w-20 h-20 object-cover rounded-md border border-gray-500 shadow-md"
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <ArrowUpTrayIcon className="w-10 h-10 text-gray-500 group-hover:text-purple-400 transition" />
                  <span className="text-sm text-gray-300 group-hover:text-purple-300 transition">
                    {t("uploadImage")}
                  </span>
                  <span className="text-xs text-gray-500">
                    {t("max_5_images")}
                  </span>
                </div>
              )}

              <input
                type="file"
                accept="image/*"
                multiple
                className="absolute inset-0 opacity-0 cursor-pointer"
                {...register("city", {
                  required: t("Please upload at least one image"),
                  validate: (files) =>
                    (files && files.length <= 5) ||
                    t("You can upload a maximum of 5 images."),
                })}
              />
            </div>

            {errors.city && (
              <p className="text-red-400 text-sm mt-1">{errors.city.message}</p>
            )}
          </div>

          {/* City Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              {t("Name")}
            </label>

            <div className="relative mt-1">
              <UserIcon className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="e.g., Tokyo"
                {...register("name", { required: t("Please enter the name") })}
                className="
                w-full p-3 pl-10 rounded-xl 
                bg-white/10 text-white
                border border-gray-600/40 
                placeholder-gray-400
                focus:ring-2 focus:ring-purple-400 
                outline-none
              "
              />
            </div>

            {errors.name && (
              <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300">
              {t("countryName")}
            </label>

            <div className="relative mt-1">
              <GlobeAltIcon className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="e.g., Japan"
                {...register("countryName", {
                  required: t("Please enter the country name"),
                })}
                className="
                w-full p-3 pl-10 rounded-xl 
                bg-white/10 text-white
                border border-gray-600/40 
                placeholder-gray-400
                focus:ring-2 focus:ring-purple-400 
                outline-none
              "
              />
            </div>

            {errors.countryName && (
              <p className="text-red-400 text-sm mt-1">
                {errors.countryName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300">
              {t("Description")}
            </label>

            <div className="relative mt-1">
              <PencilSquareIcon className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" />
              <textarea
                rows={4}
                placeholder={t("description...")}
                {...register("description", {
                  required: t("Please enter a description"),
                  minLength: {
                    value: 10,
                    message: t("Description must be at least 10 characters"),
                  },
                })}
                className="
                w-full p-3 pl-11 rounded-xl 
                bg-white/10 text-white
                border border-gray-600/40 
                placeholder-gray-400
                focus:ring-2 focus:ring-purple-400 
                outline-none
              "
              />
            </div>

            {errors.description && (
              <p className="text-red-400 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* SUBMIT */}
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="
            w-full py-3 rounded-xl 
            bg-gradient-to-r from-purple-400 to-cyan-400
            text-slate-900 font-extrabold text-lg
            shadow-lg shadow-purple-400/30
            hover:shadow-purple-500/40 
            transition-all duration-300
          "
          >
            {t("addButton")}
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
}
