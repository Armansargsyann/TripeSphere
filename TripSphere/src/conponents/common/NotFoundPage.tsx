import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import getImageSrc from "../../utils/getImageSrc";

export default function NotFoundPage() {
  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-slate-950 pt-28 pb-20 text-white">
      <div className="absolute inset-0">
        <img
          src={getImageSrc(undefined, "/fonBody.jpg")}
          className="h-full w-full object-cover opacity-70"
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-5 text-center md:px-10">
        <div className="w-full rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <Compass className="h-6 w-6 text-cyan-300" />
          </div>
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-slate-300/90">404</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">Page not found</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300/90 md:text-base">
            The page you are looking for does not exist or has been moved.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-2.5 font-semibold text-slate-900 shadow-lg shadow-cyan-500/25 transition hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/50"
            >
              Go to dashboard
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-2.5 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25"
            >
              Back home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
