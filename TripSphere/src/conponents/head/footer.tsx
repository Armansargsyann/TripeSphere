import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  const safe = (key: string, fallback: string) =>
    t(key) !== key ? t(key) : fallback;

  return (
    <footer className="w-full bg-slate-950 border-t border-white/10 mt-24">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500 bg-clip-text text-transparent">
              TripSphere
            </h2>
            <p className="text-slate-400 mt-3 text-sm leading-relaxed">
              {safe(
                "footer.desc",
                "Discover new destinations, explore countries and travel smarter with TripSphere."
              )}
            </p>
          </div>

          <div>
            <h3 className="text-slate-200 font-semibold mb-3 text-sm">
              {safe("footer.navigation", "Navigation")}
            </h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>{safe("nav.home", "Home")}</li>
              <li>{safe("nav.countries", "Countries")}</li>
              <li>{safe("nav.map", "Map")}</li>
              <li>{safe("nav.account", "Account")}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-slate-200 font-semibold mb-3 text-sm">
              {safe("footer.support", "Support")}
            </h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>{safe("footer.help", "Help Center")}</li>
              <li>{safe("footer.contact", "Contact Us")}</li>
              <li>{safe("footer.privacy", "Privacy Policy")}</li>
              <li>{safe("footer.terms", "Terms & Conditions")}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-slate-200 font-semibold mb-3 text-sm">
              {safe("footer.language", "Languages")}
            </h3>
            <div className="flex items-center gap-3">
              <button className="px-3 py-2 bg-slate-900 border border-white/10 rounded-xl text-sm text-slate-200">🇬🇧 English</button>
              <button className="px-3 py-2 bg-slate-900 border border_white/10 rounded-xl text-sm text-slate-200">🇦🇲 Armenian</button>
              <button className="px-3 py-2 bg-slate-900 border border_white/10 rounded-xl text-sm text-slate-200">🇷🇺 Russian</button>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 flex items-center justify-between">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} TripSphere
          </p>

          <div className="flex items-center gap-5 text-slate-500 text-xs">
            <span>{safe("footer.privacy", "Privacy")}</span>
            <span>{safe("footer.terms", "Terms")}</span>
            <span>{safe("footer.cookies", "Cookies")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
