import { useForm } from "react-hook-form";
import type { FormValues } from "../../types/foradmintypes";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../app/hooks";
import { adminKeyCheck } from "../../features/User/UserAPI";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const Adminkey = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    dispatch(adminKeyCheck(data))
      .unwrap()
      .then(() => navigate("/account"));
  };

  return (
    <section
      className="
        relative min-h-screen w-full 
        flex justify-center items-center 
        bg-gradient-to-br from-[#0a0a0f] via-[#11121a] to-[#0b0e15]
        text-white px-4
      "
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="
          relative w-full max-w-md 
          rounded-3xl p-10 
          bg-white/5 backdrop-blur-2xl 
          border border-white/10
          shadow-[0_0_45px_rgba(0,0,0,0.75)]
        "
      >
        {/* TOP GRADIENT LINE */}
        <div
          className="
            absolute top-0 left-0 w-full h-[3px] rounded-t-3xl
            bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-600 opacity-90
          "
        />

        <h1
          className="
            text-4xl font-extrabold text-center mb-4
            bg-gradient-to-r from-cyan-300 to-blue-400
            bg-clip-text text-transparent drop-shadow-xl
          "
        >
          {t("title")}
        </h1>

        <p className="text-center text-white/60 mb-8">
          {t("description")}
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-7">
          {/* PASSWORD FIELD */}
          <div className="relative">
            <input
              type="password"
              placeholder={t("adminKey.input_placeholder")}
              className="
                w-full px-4 py-3 rounded-xl
                bg-white/10 text-white 
                border border-white/10 
                placeholder-white/40
                focus:outline-none focus:ring-2 focus:ring-cyan-400
                backdrop-blur-xl
              "
              {...register("adminToken", {
                required: t("error_required"),
              })}
            />

            {errors.adminToken && (
              <p className="text-red-400 text-sm mt-2 flex items-center gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 110-16 8 8 0 010 16zm0-5a1 1 0 100-2 1 1 0 000 2zm-1-7a1 1 0 112 0v4a1 1 0 11-2 0V6z"
                    clipRule="evenodd"
                  />
                </svg>
                {errors.adminToken.message}
              </p>
            )}
          </div>

          {/* SUBMIT BUTTON */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="
              w-full py-3 rounded-xl 
              bg-gradient-to-r from-amber-400 to-orange-500 
              text-black font-extrabold text-lg tracking-wide
              shadow-lg shadow-orange-400/40 hover:shadow-orange-500/50
              transition-all duration-300
            "
          >
            {t("adminKey.submit_button")}
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
};

export default Adminkey;
