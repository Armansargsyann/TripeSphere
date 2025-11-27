import Map from "../../map/map";
import Top20Countries from "../../ForStyles/top20countres";
import { useTranslation } from "react-i18next";

export default function Body() {
  const { t } = useTranslation();
  const safe = (key: string, fallback: string) =>
    t(key) !== key ? t(key) : fallback;

  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <img
          src="/fonBody.jpg"
          alt="Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/70 to-slate-950/95" />
        <div className="absolute -top-20 -left-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-purple-500/25 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto pt-24 pb-24 px-4 md:px-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/70 border border-cyan-400/40 shadow-lg shadow-cyan-500/20 mb-6">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.2em] text-cyan-200/90">
            {safe("body.badge", "Smart Travel · TripSphere")}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] items-start">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
              <span className="block bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500 bg-clip-text text-transparent">
                {safe("body.title1", "Welcome to TripSphere")}
              </span>
              <span className="block mt-2 text-slate-100">
                {safe(
                  "body.title2",
                  "Your smart companion in travel"
                )}
              </span>
            </h1>

            <p className="mt-5 text-base md:text-lg text-slate-200/80 max-w-xl">
              {safe(
                "body.description",
                "Discover new countries, cities and destinations on one platform — an interactive map, top destinations, users and an admin system."
              )}
            </p>

            <div className="mt-8 rounded-2xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-[0_18px_60px_rgba(0,0,0,0.65)] p-4 md:p-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="flex-1">
                  <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    {safe("body.searchLabel", "Where are we going?")}
                  </label>
                  <input
                    type="text"
                    placeholder={safe(
                      "body.searchPlaceholder",
                      "Example: Paris, Yerevan, Tokyo..."
                    )}
                    className="mt-2 w-full rounded-xl bg-slate-800/70 border border_white/10 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500
                    focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 md:flex md:flex-row">
                  <button className="w-full rounded-xl border border-white/10 bg-slate-800/70 px-4 py-2.5 text-sm text-slate-100 hover:border-cyan-400/60 hover:bg-slate-800 transition">
                    {safe("body.showMap", "Show Map")}
                  </button>

                  <button className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-amber-500/30 hover:scale-[1.02] hover:shadow-amber-400/40 transition">
                    {safe("body.findTop", "Find Top Destinations")}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 lg:mt-0">
            <div className="w-full rounded-3xl bg-slate-900/80 border border_white/15 backdrop-blur-2xl shadow-[0_20px_70px_rgba(0,0,0,0.75)] p-5 md:p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg md:text-xl font-semibold text-slate-50">
                    {safe("body.popularTitle", "Popular Destinations")}
                  </h2>
                  <p className="text-xs md:text-sm text-slate-400 mt-1">
                    {safe("body.popularSubtitle", "Top 20 countries based on TripSphere data")}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.18em] bg-cyan-500/10 text-cyan-300 border border-cyan-400/30">
                  {safe("body.liveData", "Live Data")}
                </span>
              </div>

              <div className="rounded-2xl bg-slate-900/70 border border-white/5 p-3 md:p-4 max-h-[460px] overflow-hidden">
                <Top20Countries />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.85)] p-4 md:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg md:text-xl font-semibold text-slate-50">
                {safe("body.mapTitle", "Interactive Map")}
              </h2>
              <p className="text-xs md:text-sm text-slate-400 mt-1">
                {safe("body.mapSubtitle", "View countries on the world map and explore new destinations.")}
              </p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border_white/10 bg-slate-900/80">
            <Map />
          </div>
        </div>
      </div>
    </section>
  );
}
