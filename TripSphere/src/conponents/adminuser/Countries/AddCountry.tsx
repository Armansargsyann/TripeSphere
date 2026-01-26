import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useForm, type SubmitHandler } from "react-hook-form";

import  { useState, useEffect } from "react";
import { GlobeAltIcon, PencilSquareIcon, ArrowUpTrayIcon } from "@heroicons/react/24/solid";
import type { IdataforpostCountry, ImagePreview } from "../../../types/countries&citys";
import { postCountry } from "../../../features/Adminconfig/AdminconfigApi";
import { useAppDispatch } from "../../../app/hooks";
import Succses from "../../../config/sucsses";
import getImageSrc from "../../../utils/getImageSrc";


export default function AddCountry() {
  const { t } = useTranslation();
  const [showSuccess, setShowSuccess] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } =
    useForm<IdataforpostCountry>({ mode: "onTouched" });

  const [imagePreviews, setImagePreviews] = useState<ImagePreview[]>([]);
  const dispatch = useAppDispatch();

  const onSubmit: SubmitHandler<IdataforpostCountry> = (data) => {
    dispatch(postCountry(data))
      .unwrap()
      .then(() => setShowSuccess(true))
      .catch(console.error);
  };

  const countryFiles = watch("country");

  useEffect(() => {
    const cleanupUrls = () =>
      imagePreviews.forEach((p) => URL.revokeObjectURL(p.url));

    if (countryFiles && countryFiles.length > 0) {
      const newPrev = Array.from(countryFiles).map((file, i) => ({
        id: i,
        url: URL.createObjectURL(file)
      }));
      cleanupUrls();
      setImagePreviews(newPrev);
      return cleanupUrls;
    } else {
      cleanupUrls();
      setImagePreviews([]);
    }
  }, [countryFiles]);

  return (
    <section className="
      min-h-screen w-full 
      bg-gradient-to-br from-[#0A0F1E] via-[#101624] to-[#0A0F1E]
      flex justify-center items-start 
      pt-24 pb-20 px-4
    ">
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="
        w-full max-w-lg 
        bg-white/10 
        backdrop-blur-2xl 
        rounded-3xl 
        shadow-[0_20px_60px_rgba(0,0,0,0.35)]
        border border-white/10
        p-10 relative
      "
      >
        {/* Top glowing line */}
        <div className="
          absolute top-0 left-0 w-full h-[3px] rounded-t-3xl 
          bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300
          opacity-80
        " />

        <h2 className="
          text-4xl font-extrabold text-center mb-8 
          bg-gradient-to-r from-cyan-300 to-blue-400 
          bg-clip-text text-transparent
        ">
          {t("addCountry")}
        </h2>

        <Succses visible={showSuccess} onClose={() => setShowSuccess(false)}/>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-7">

          {/* Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              {t("Country Images")}
            </label>

            <div className="
              relative border-2 border-dashed border-gray-500/40 
              rounded-xl p-6 text-center 
              hover:border-cyan-400 
              transition duration-300 cursor-pointer group
              bg-black/10 backdrop-blur-xl
            ">
              {imagePreviews.length > 0 ? (
                <div className="flex flex-wrap gap-3 justify-center">
                  {imagePreviews.map((preview) => (
                    <img
                      key={preview.id}
                      src={getImageSrc(preview.url, "/jpg1.jpg")}
                      alt={`Preview ${preview.id + 1}`}
                      className="w-20 h-20 object-cover rounded-md border border-gray-600 shadow-md"
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <ArrowUpTrayIcon className="w-10 h-10 text-gray-500 group-hover:text-cyan-300 transition"/>
                  <span className="text-sm text-gray-300 group-hover:text-cyan-300">
                    {t("uploadImage")}
                  </span>
                  <span className="text-xs text-gray-500">{t("max_5_images")}</span>
                </div>
              )}

              <input
                type="file"
                accept="image/*"
                multiple
                className="absolute inset-0 opacity-0 cursor-pointer"
                {...register("country", {
                  required: t("Please upload at least one image"),
                  validate: (files) =>
                    (files && files.length <= 5) || t("You can upload a maximum of 5 images."),
                })}
              />
            </div>

            {errors.country && (
              <p className="text-red-400 text-sm mt-1">{errors.country.message}</p>
            )}
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              {t("Name")}
            </label>

            <div className="relative mt-1">
              <GlobeAltIcon className="w-5 h-5 text-gray-400 absolute left-3 top-3"/>
              <input
                type="text"
                placeholder="e.g., Armenia"
                {...register("name", { required: t("Please enter the name") })}
                className="
                  w-full p-3 pl-10 rounded-xl 
                  bg-white/10 text-white 
                  border border-gray-500/40 
                  placeholder-gray-400
                  focus:ring-2 focus:ring-cyan-400 
                  outline-none
                "
              />
            </div>

            {errors.name && (
              <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              {t("Description")}
            </label>

            <div className="relative mt-1">
              <PencilSquareIcon className="w-5 h-5 text-gray-400 absolute left-3 top-3.5"/>
              <textarea
                rows={4}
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
                  border border-gray-500/40 
                  placeholder-gray-400
                  focus:ring-2 focus:ring-cyan-400 
                  outline-none
                "
              />
            </div>

            {errors.description && (
              <p className="text-red-400 text-sm mt-1">{errors.description.message}</p>
            )}
          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="
              w-full py-3 rounded-xl 
              bg-gradient-to-r from-cyan-400 to-blue-500
              text-slate-900 font-extrabold text-lg
              shadow-lg shadow-cyan-400/30
              hover:shadow-cyan-500/40 
              transition-all duration-300
            "
          >
            {t("Add Country")}
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
}
