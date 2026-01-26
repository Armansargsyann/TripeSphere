import { useTranslation } from "react-i18next";
import HeroSearchSection from "../home/HeroSearchSection";
import CountryGrid from "../home/CountryGrid";
export default function Body() {
  const { t } = useTranslation();
  const safe = (key: string, fallback: string) =>
    t(key) !== key ? t(key) : fallback;

  return (
    <section className="min-h-screen bg-slate-950 text-white">
      <HeroSearchSection />

      <div className="mx-auto max-w-6xl px-4 pb-20 pt-12">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-white">
            {safe("body.popularTitle", "Popular destinations")}
          </h2>
          <p className="mt-1 text-sm text-slate-200/70">
            {safe("body.popularSubtitle", "Explore the most loved countries right now.")}
          </p>
        </div>

        <CountryGrid />
      </div>
    </section>
  );
}
