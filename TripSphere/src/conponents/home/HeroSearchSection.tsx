import { useTranslation } from "react-i18next";
import getImageSrc from "../../utils/getImageSrc";

export default function HeroSearchSection() {
  const { t } = useTranslation();
  const safe = (key: string, fallback: string) =>
    t(key) !== key ? t(key) : fallback;

  return (
    <section className="relative min-h-[70vh] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={getImageSrc(undefined, "/fon1.jpg")}
          alt="TripSphere hero"
          className="h-full w-full object-cover"
          
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-slate-950/80" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-6xl flex-col items-center justify-center px-4 py-16 text-center text-white">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
          {safe("body.title1", "Where would you like to stay?")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-200/80 sm:text-base">
          {safe(
            "body.description",
            "Search handpicked destinations and plan your next journey with TripSphere.",
          )}
        </p>

        
      </div>
    </section>
  );
}
