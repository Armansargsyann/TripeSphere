import { useTranslation } from "react-i18next";

export default function AboutUs() {
  const { t } = useTranslation();

  const safe = (key: string, fallback: string) => t(key) !== key ? t(key) : fallback;

  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950 pt-28 pb-20">
      <div className="absolute inset-0">
        <img
          src="/fonBody.jpg"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/95 via-slate-950/80 to-slate-950/95" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-10">
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500 bg-clip-text text-transparent">
            {safe("about.title", "About TripSphere")}
          </h1>

          <p className="mt-4 text-slate-300 max-w-2xl mx-auto text-sm md:text-base">
            {safe(
              "about.subtitle",
              "TripSphere is a modern travel platform designed to help explorers discover new destinations, explore countries on interactive maps, and manage travel more intelligently."
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl p-8 shadow-[0_20px_80px_rgba(0,0,0,0.65)]">
            <h2 className="text-xl font-semibold text-cyan-300 mb-3">
              {safe("about.mission.title", "Our Mission")}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {safe(
                "about.mission.text",
                "We aim to make travel planning simple, enjoyable and inspiring."
              )}
            </p>
          </div>

          <div className="rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl p-8 shadow-[0_20px_80px_rgba(0,0,0,0.65)]">
            <h2 className="text-xl font-semibold text-purple-300 mb-3">
              {safe("about.why.title", "Why TripSphere?")}
            </h2>
            <ul className="text-slate-300 text-sm space-y-3">
              <li>{safe("about.why.items.0", "• Interactive world map with insights")}</li>
              <li>{safe("about.why.items.1", "• Modern and fast UI experience")}</li>
              <li>{safe("about.why.items.2", "• User accounts and favorites")}</li>
              <li>{safe("about.why.items.3", "• Admin tools for managing data")}</li>
              <li>{safe("about.why.items.4", "• Built for travelers and explorers")}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl p-10 shadow-[0_20px_80px_rgba(0,0,0,0.65)]">
          <h2 className="text-2xl font-semibold text-amber-300 mb-5 text-center">
            {safe("about.vision.title", "Our Vision")}
          </h2>
          <p className="text-slate-300 text-sm md:text-base max-w-3xl mx-auto leading-relaxed text-center">
            {safe(
              "about.vision.text",
              "We believe travel expands minds, connects cultures and creates unforgettable memories."
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
