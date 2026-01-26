
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../app/hooks";
import { registerUser, verifyEmailforSignup } from "../../features/User/UserAPI";
import type { RegisterData } from "../../types/signin";
import { useState } from "react";
import getImageSrc from "../../utils/getImageSrc";

export const Signup = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [flag, setFlag] = useState<boolean>(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterData>();

  const onSubmit = (data: RegisterData) => {
    if (!flag) {
      dispatch(registerUser(data))
        .unwrap()
        .then(() => setFlag(true));
    } else {
      dispatch(
        verifyEmailforSignup({
          email: data.email,
          password: data.password,
          code: data.code,
        })
      )
        .unwrap()
        .then(() => navigate("/dashboard"));
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <img
          src={getImageSrc(undefined, "/signupfon.jpg")}
          alt="Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950/80 to-slate-950" />
      </div>

      <div className="relative z-10 max-w-5xl w-full px-4 md:px-8 flex flex-col md:flex-row gap-10 items-center">
        <div className="hidden md:block flex-1">
          <h1 className="text-4xl md:text-5xl font-black leading-tight">
            <span className="block bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500 bg-clip-text text-transparent">
              Create your TripSphere account
            </span>
          </h1>
          <p className="mt-4 text-slate-200/80 text-sm md:text-base max-w-md">
            Join TripSphere to explore destinations and discover the world with a modern travel platform.
          </p>
        </div>

        <div className="w-full max-w-md">
          <div className="rounded-3xl bg-slate-950/80 border border-white/10 backdrop-blur-2xl shadow-[0_20px_70px_rgba(0,0,0,0.85)] p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-semibold text-slate-50 mb-1">
              Sign Up
            </h2>
            <p className="text-xs md:text-sm text-slate-400 mb-6">
              Fill the fields below to create your TripSphere account.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Username
                </label>
                <input
                  {...register("username", { required: true })}
                  type="text"
                  placeholder="Your username"
                  className="w-full rounded-xl bg-slate-900/80 border border-white/10 px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
                />
                {errors.username && (
                  <p className="mt-1 text-[11px] text-red-400">Username is required.</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Email
                </label>
                <input
                  {...register("email", { required: true })}
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-slate-900/80 border border-white/10 px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
                />
                {errors.email && (
                  <p className="mt-1 text-[11px] text-red-400">Email is required.</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Password
                </label>
                <input
                  {...register("password", { required: true, minLength: 6 })}
                  type="password"
                  placeholder="At least 6 characters"
                  className="w-full rounded-xl bg-slate-900/80 border border-white/10 px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
                />
                {errors.password && (
                  <p className="mt-1 text-[11px] text-red-400">
                    Password must be at least 6 characters.
                  </p>
                )}
              </div>

             { flag && <div className="mt-5">
                <label className="text-xs font-semibold text-slate-300 mb-2 block uppercase tracking-wide">
                  Verification code
                </label>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter your 6-digit code"
                  className="
                    text-center tracking-[0.35em] text-lg font-semibold
                    w-full rounded-2xl bg-slate-900/80 border border-white/10 
                    px-4 py-3 text-slate-100 placeholder:text-slate-500
                    focus:outline-none focus:border-cyan-400 focus:ring-2 
                    focus:ring-cyan-500/30
                  "
                  {...register("code", { required: true, minLength: 6 })}
                />
                {errors.code && (
                  <p className="mt-1 text-[11px] text-red-400">
                    code must be at least 6 characters.
                  </p>
                )}
              </div>
                        }
              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-amber-500/30 hover:scale-[1.02] hover:shadow-amber-400/50 transition"
              >
                Create account
              </button>
            </form>

            <p className="mt-5 text-xs text-slate-400 text-center">
              Already have an account?{" "}
              <Link to="/signin" className="text-cyan-300 hover:text-cyan-200 transition">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
