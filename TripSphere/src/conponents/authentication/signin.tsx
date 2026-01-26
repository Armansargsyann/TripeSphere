import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { loginUser } from "../../features/User/UserAPI";
import type { IUserr } from "../../types/signin";
import getImageSrc from "../../utils/getImageSrc";

export const Signin = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { error, loading, } = useAppSelector((state) => state.userS);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IUserr>();

  const onSubmit = (data: IUserr) => {
    dispatch(loginUser(data))
      .unwrap()
      .then(() => {
        navigate("/account");
      })
      .catch(() => {});
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <img
          src={getImageSrc(undefined, "/imageSignin/img.jpg")}
          alt="Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950/80 to-slate-950" />
      </div>

      <div className="relative z-10 max-w-5xl w-full px-4 md:px-8 flex flex-col md:flex-row gap-10 items-center">
        <div className="hidden md:block flex-1">
          <h1 className="text-4xl md:text-5xl font-black leading-tight">
            <span className="block bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500 bg-clip-text text-transparent">
              Welcome back to TripSphere
            </span>
          </h1>
          <p className="mt-4 text-slate-200/80 text-sm md:text-base max-w-md">
            Sign in to continue exploring destinations, managing your trips and discovering new places.
          </p>
        </div>

        <div className="w-full max-w-md">
          <div className="rounded-3xl bg-slate-950/80 border border-white/10 backdrop-blur-2xl shadow-[0_20px_70px_rgba(0,0,0,0.85)] p-6 md:p-8">

            {error && (
              <p className="text-red-400 text-sm text-center mb-4 bg-red-500/10 border border-red-500/30 rounded-xl py-2 px-3">
                {error}
              </p>
            )}

            <h2 className="text-xl md:text-2xl font-semibold text-slate-50 mb-1">
              Sign In
            </h2>
            <p className="text-xs md:text-sm text-slate-400 mb-6">
              Enter your email and password to access your account.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Username
                </label>
                <input
                  {...register("username", { required: true })}
                  type="text"
                  placeholder="username or email"
                  className="w-full rounded-xl bg-slate-900/80 border border-white/10 px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
                />
                {errors.username && (
                  <p className="mt-1 text-[11px] text-red-400">Username is required.</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Password
                </label>
                <input
                  {...register("password", { required: true })}
                  type="password"
                  placeholder="Your password"
                  className="w-full rounded-xl bg-slate-900/80 border border-white/10 px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
                />
                {errors.password && (
                  <p className="mt-1 text-[11px] text-red-400">Password is required.</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-amber-500/30 transition hover:scale-[1.02] hover:shadow-amber-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/60 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div className="mt-5 text-xs text-slate-400 text-center space-y-2">
              <Link
                to="/forgot-password"
                className="text-cyan-300 hover:text-cyan-200 transition"
              >
                Forgot password?
              </Link>
              <p>
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-cyan-300 hover:text-cyan-200 transition"
              >
                Sign up
              </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
