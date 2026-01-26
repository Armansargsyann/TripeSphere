import { useTranslation } from "react-i18next";
import getImageSrc from "../../../utils/getImageSrc";

export default function AboutUs() {
  const { t } = useTranslation();
  const safe = (key: string, fallback: string) =>
    t(key) !== key ? t(key) : fallback;

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#05070A] text-white">
     
      <div className="absolute inset-0">
        <img
          src={getImageSrc(undefined, "/forBody.jpg")}
          alt=""
          className="w-full h-full object-cover opacity-70"
           
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.12),transparent_45%),radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.10),transparent_50%),radial-gradient(circle_at_50%_90%,rgba(34,197,94,0.10),transparent_55%)]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-10 pt-24 pb-16">
       
        <div className="mb-10 flex items-center justify-between text-sm text-white/70">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/10 backdrop-blur">
              TripSphere
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a className="hover:text-white transition" href="#about">
              {safe("about.nav.about", "About")}
            </a>
            <a className="hover:text-white transition" href="#why">
              {safe("about.nav.why", "Why us")}
            </a>
            <a className="hover:text-white transition" href="#contact">
              {safe("about.nav.contact", "Contacts")}
            </a>
          </div>
        </div>

        {/* HERO */}
        <div
          id="about"
          className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-10 items-start"
        >
          {/* Left hero text */}
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-tight">
              {safe("about.hero.title", "Discover & plan trips")}
              <br />
              <span className="text-white/85">
                {safe("about.hero.title2", "with comfort")}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-white/70 text-sm md:text-base leading-relaxed">
              {safe(
                "about.hero.subtitle",
                "TripSphere helps you explore countries, collect ideas, manage trips, and keep everything organized in one modern platform."
              )}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/catalog"
                className="inline-flex items-center gap-2 rounded-2xl bg-white text-black px-5 py-3 font-semibold shadow-lg hover:scale-[1.02] transition"
              >
                {safe("about.hero.cta", "Open catalog")}
                <span aria-hidden>↗</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-5 py-3 font-semibold ring-1 ring-white/15 backdrop-blur hover:bg-white/15 transition"
              >
                {safe("about.hero.cta2", "Discuss project")}
              </a>
            </div>
          </div>

          {/* Right plant card */}
          <div className="lg:justify-self-end">
            <div className="rounded-[28px] bg-white/10 ring-1 ring-white/15 backdrop-blur-xl shadow-[0_25px_90px_rgba(0,0,0,0.55)] p-5">
              <div className="rounded-[22px] bg-black/30 ring-1 ring-white/10 p-5">
                <div className="flex items-center justify-center">
                  <img
                    src={getImageSrc(undefined, "/plant.png")}
                    alt="Plant"
                    className="h-40 w-40 object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.55)]"
                    onError={(e) => {
                      // fallback if you don't have plant.png
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>

                <div className="mt-4">
                  <button className="w-full rounded-2xl bg-white text-black px-4 py-3 font-semibold shadow-lg hover:scale-[1.02] transition">
                    {safe("about.hero.cardBtn", "Open catalog")}{" "}
                    <span aria-hidden>↗</span>
                  </button>
                </div>
              </div>

              <p className="mt-4 text-xs text-white/60 leading-relaxed">
                {safe(
                  "about.hero.cardNote",
                  "We create cozy travel planning experiences that boost productivity and reduce stress."
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Mid section: image + stats chips */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 items-start">
          {/* Big image/video placeholder */}
          <div className="rounded-[28px] overflow-hidden bg-white/10 ring-1 ring-white/15 backdrop-blur-xl shadow-[0_25px_90px_rgba(0,0,0,0.55)]">
            <div className="relative">
              <img
                src={getImageSrc(undefined, "/office.jpg")}
                alt="Preview"
                className="h-[260px] md:h-[340px] w-full object-cover opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Play button mimic */}
              <div className="absolute left-6 bottom-6 flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-white/15 ring-1 ring-white/20 backdrop-blur flex items-center justify-center">
                  <div className="h-0 w-0 border-y-[8px] border-y-transparent border-l-[12px] border-l-white/80 ml-1" />
                </div>
                <div>
                  <p className="font-semibold">
                    {safe("about.mid.title", "We turn ideas into trips")}
                  </p>
                  <p className="text-xs text-white/70">
                    {safe("about.mid.subtitle", "Watch how it works")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats pills */}
          <div className="space-y-4">
            <p className="text-white/70 text-sm leading-relaxed">
              {safe(
                "about.stats.note",
                "Even complex planning can feel easy when everything is in one place."
              )}
            </p>

            <div className="grid gap-3">
              <div className="rounded-2xl bg-white/10 ring-1 ring-white/15 backdrop-blur px-5 py-4 flex items-center justify-between">
                <span className="text-2xl font-extrabold">10</span>
                <span className="text-sm text-white/70">
                  {safe("about.stats.years", "years on market")}
                </span>
              </div>

              <div className="rounded-2xl bg-white/10 ring-1 ring-white/15 backdrop-blur px-5 py-4 flex items-center justify-between">
                <span className="text-2xl font-extrabold">500+</span>
                <span className="text-sm text-white/70">
                  {safe("about.stats.projects", "completed projects")}
                </span>
              </div>

              <div className="rounded-2xl bg-white/10 ring-1 ring-white/15 backdrop-blur px-5 py-4 flex items-center justify-between">
                <span className="text-2xl font-extrabold">99%</span>
                <span className="text-sm text-white/70">
                  {safe("about.stats.happy", "happy clients")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* WHY US */}
        <div id="why" className="mt-16">
          <h2 className="text-center text-xl md:text-2xl font-bold text-white/90">
            {safe("about.why2.title", "4 reasons why working with us is easy")}
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                n: "1",
                title: safe("about.reasons.1.title", "Quality"),
                text: safe(
                  "about.reasons.1.text",
                  "We focus on a clean architecture and solid UX details."
                ),
              },
              {
                n: "2",
                title: safe("about.reasons.2.title", "Speed"),
                text: safe(
                  "about.reasons.2.text",
                  "Fast iterations with consistent results and high standards."
                ),
              },
              {
                n: "3",
                title: safe("about.reasons.3.title", "Variety"),
                text: safe(
                  "about.reasons.3.text",
                  "Flexible features and modules depending on your needs."
                ),
              },
              {
                n: "4",
                title: safe("about.reasons.4.title", "Availability"),
                text: safe(
                  "about.reasons.4.text",
                  "We deliver solutions for projects of any complexity."
                ),
              },
            ].map((x) => (
              <div
                key={x.n}
                className="rounded-3xl bg-white/10 ring-1 ring-white/15 backdrop-blur-xl p-6 shadow-[0_18px_70px_rgba(0,0,0,0.55)]"
              >
                <div className="text-5xl font-extrabold text-white/25">
                  {x.n}
                </div>
                <div className="mt-3">
                  <h3 className="font-bold text-white/90">{x.title}</h3>
                  <p className="mt-2 text-sm text-white/70 leading-relaxed">
                    {x.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CONTACT */}
        <div id="contact" className="mt-16">
          <div className="relative rounded-[32px] bg-white/10 ring-1 ring-white/15 backdrop-blur-xl shadow-[0_25px_90px_rgba(0,0,0,0.6)] overflow-hidden">
            {/* Decorative plant */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-[220px] hidden md:block">
              <img
                src={getImageSrc(undefined, "/plant2.png")}
                alt=""
                className="h-full w-full object-cover opacity-70"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-8 p-7 md:p-10 md:pl-16">
              <div>
                <h3 className="text-2xl md:text-3xl font-extrabold">
                  {safe("about.contact.title", "Discuss project details?")}
                </h3>
                <p className="mt-3 text-sm text-white/70 max-w-md">
                  {safe(
                    "about.contact.subtitle",
                    "Leave your contacts and a short message — we’ll get back to you."
                  )}
                </p>

                <div className="mt-6 flex items-center gap-3 text-white/70">
                  <div className="h-10 w-10 rounded-full bg-white/10 ring-1 ring-white/15 backdrop-blur flex items-center justify-center">
                    <span className="text-lg">◎</span>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-white/10 ring-1 ring-white/15 backdrop-blur flex items-center justify-center">
                    <span className="text-lg">⌁</span>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-white/10 ring-1 ring-white/15 backdrop-blur flex items-center justify-center">
                    <span className="text-lg">◍</span>
                  </div>
                </div>
              </div>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="space-y-4"
              >
                <input
                  className="w-full rounded-2xl bg-white/10 ring-1 ring-white/15 backdrop-blur px-4 py-3 text-sm placeholder:text-white/40 outline-none focus:ring-white/25"
                  placeholder={safe("about.contact.name", "Name")}
                />
                <input
                  className="w-full rounded-2xl bg-white/10 ring-1 ring-white/15 backdrop-blur px-4 py-3 text-sm placeholder:text-white/40 outline-none focus:ring-white/25"
                  placeholder={safe("about.contact.phone", "Phone")}
                />
                <textarea
                  rows={4}
                  className="w-full rounded-2xl bg-white/10 ring-1 ring-white/15 backdrop-blur px-4 py-3 text-sm placeholder:text-white/40 outline-none focus:ring-white/25 resize-none"
                  placeholder={safe("about.contact.comment", "Comment")}
                />

                <button className="w-full rounded-2xl bg-white text-black font-semibold px-5 py-3 shadow-lg hover:scale-[1.01] transition">
                  {safe("about.contact.send", "Send")}
                </button>

                <p className="text-xs text-white/50">
                  {safe(
                    "about.contact.policy",
                    "By clicking send you agree to the processing of personal data."
                  )}
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 flex items-center justify-between text-xs text-white/50">
          <span>© {new Date().getFullYear()} TripSphere</span>
          <div className="flex items-center gap-4">
            <a className="hover:text-white/80 transition" href="#about">
              {safe("about.footer.about", "About")}
            </a>
            <a className="hover:text-white/80 transition" href="#why">
              {safe("about.footer.why", "Why")}
            </a>
            <a className="hover:text-white/80 transition" href="#contact">
              {safe("about.footer.contact", "Contact")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
