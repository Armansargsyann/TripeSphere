import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../app/hooks";
import { forgotPassword } from "../../features/User/UserAPI";

type ForgotPasswordData = {
  email: string;
};

export function ForgotPassword() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [message, setMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ForgotPasswordData>();

  const onSubmit: SubmitHandler<ForgotPasswordData> = (data) => {
    setMessage(null);
    setIsSuccess(false);

    dispatch(forgotPassword(data))
      .unwrap()
      .then((successMessage) => {
        setIsSuccess(true);
        setMessage(successMessage);
        reset();
      })
      .catch((error) => {
        setIsSuccess(false);
        setMessage(typeof error === "string" ? error : "Failed to send reset link");
      });
  };

  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-slate-950 px-4 pb-16 pt-28 text-white md:px-8">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-10 h-72 w-72 rounded-full bg-cyan-500/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-indigo-500/15 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
        <h2 className="text-3xl font-extrabold tracking-tight">Forgot password</h2>
        <p className="mt-2 text-sm text-slate-300">
          We’ll send a reset link to your email.
        </p>

        {message ? (
          <div
            className={`mt-5 rounded-2xl border p-3 text-sm ${
              isSuccess
                ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-100"
                : "border-red-400/20 bg-red-500/10 text-red-100"
            }`}
          >
            {message}
          </div>
        ) : null}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="block text-xs font-medium text-slate-300 mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              className={`w-full rounded-2xl border bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:ring-2 ${
                errors.email
                  ? "border-red-400/50 focus:ring-red-400/30"
                  : "border-white/10 focus:ring-cyan-400/25"
              }`}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email",
                },
              })}
            />
            {errors.email ? (
              <p className="mt-1 text-xs text-red-300">{errors.email.message}</p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-3 font-semibold text-slate-900 shadow-lg shadow-cyan-500/25 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send reset link"}
          </button>

          <p className="text-center text-sm text-slate-300">
            Remembered it?{" "}
            <button
              type="button"
              onClick={() => navigate("/signin")}
              className="text-cyan-300 hover:underline"
            >
              Back to sign in
            </button>
          </p>
        </form>
      </div>
    </section>
  );
}
