import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const safe = (key: string, fallback: string) =>
    t(key) !== key ? t(key) : fallback;

  return (
    <header className="fixed top-0 left-0 w-full z-[100]">
      <div className="backdrop-blur-xl bg-slate-950/60 border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.50)]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between">
          <Link
            to="/"
            className="text-xl font-bold bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500 bg-clip-text text-transparent tracking-wide"
          >
            TripSphere
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/dashboard" className="text-slate-200 hover:text-cyan-300 transition text-sm font-medium">
              {safe("nav.home", "Home")}
            </Link>
            <Link to="/countries" className="text-slate-200 hover:text-cyan-300 transition text-sm font-medium">
              {safe("nav.countries", "Countries")}
            </Link>
            <Link to="/fullmap" className="text-slate-200 hover:text-cyan-300 transition text-sm font-medium">
              {safe("nav.map", "Map")}
            </Link>
            <Link to="/account" className="text-slate-200 hover:text-cyan-300 transition text-sm font-medium">
              {safe("nav.account", "Account")}
            </Link>

            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/70 border border-slate-700 text-slate-200 hover:border-cyan-400/60 transition text-sm"
              >
                <Globe size={18} />
                {safe("nav.language", "Language")}
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-32 rounded-xl overflow-hidden bg-slate-900 border border-slate-700 shadow-lg">
                  <button className="w-full px-4 py-2 text-left text-slate-200 hover:bg-slate-800 text-sm">🇬🇧 English</button>
                  <button className="w-full px-4 py-2 text-left text-slate-200 hover:bg-slate-800 text-sm">🇦🇲 Armenian</button>
                  <button className="w-full px-4 py-2 text-left text-slate-200 hover:bg-slate-800 text-sm">🇷🇺 Russian</button>
                </div>
              )}
            </div>
           {!localStorage.getItem("Authorization") && (
  <div className="flex items-center gap-3">
    <Link
      to="/signup"
      className="px-5 py-2 rounded-xl border border-white/10 text-slate-200 hover:border-cyan-300 transition text-sm font-medium"
    >
      {safe("nav.signup", "Sign Up")}
    </Link>

    <Link
      to="/signin"
      className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-900 text-sm font-semibold shadow-lg shadow-amber-500/30 hover:scale-[1.03] hover:shadow-amber-400/50 transition"
    >
      {safe("nav.signin", "Sign In")}
    </Link>
  </div>
)}

          </nav>

          <button onClick={() => setOpen(!open)} className="md:hidden text-slate-200">
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>
    </header>
  );
}
