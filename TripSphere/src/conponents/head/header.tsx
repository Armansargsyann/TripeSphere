import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Globe, LogOut } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { logout } from "../../features/User/UserSlice";

type NavItem = {
  to: string;
  label: string;
};

export default function Header() {
  const dispatch = useAppDispatch();
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { user } = useAppSelector((s) => s.userS);
  const isAuthed = Boolean(localStorage.getItem("Authorization") || user);

  const safe = (key: string, fallback: string) =>
    t(key) !== key ? t(key) : fallback;

  const navItems: NavItem[] = !isAuthed
    ? [
        { to: "/about", label: safe("nav.about", "About Us") },
        { to: "/fullmap", label: safe("nav.map", "Map") },
      ]
    : [
        { to: "/dashboard", label: safe("nav.home", "Home") },
        { to: "/trips", label: safe("nav.trips", "Trips") },
        { to: "/create-trip", label: safe("nav.createTrip", "Create Trip") },
        { to: "/community", label: safe("nav.community", "Community") },
        { to: "/account", label: safe("nav.account", "Account") },
        { to: "/settings", label: safe("nav.settings", "Settings") },
      ];

  const linkBase =
    "text-sm font-medium text-slate-200/95 transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40 rounded-lg px-2 py-1";

  const linkActive = "text-cyan-300";

  const handleLogout = () => {
    dispatch(logout());
    setOpen(false);
  };

  const renderNavLink = (item: NavItem, onClick?: () => void) => (
    <NavLink
      key={item.to}
      to={item.to}
      onClick={onClick}
      className={({ isActive }) =>
        [linkBase, isActive ? linkActive : ""].join(" ").trim()
      }
    >
      {item.label}
    </NavLink>
  );

  return (
    <header className="fixed left-0 top-0 z-[100] w-full">
      <div className="border-b border-white/10 bg-slate-950/70 shadow-[0_4px_30px_rgba(0,0,0,0.50)] backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
          <Link
            to="/"
            className="bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500 bg-clip-text text-xl font-bold tracking-wide text-transparent"
          >
            TripSphere
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => renderNavLink(item))}

            <div className="relative">
              <button
                onClick={() => setLangOpen((v) => !v)}
                className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-200 transition hover:border-cyan-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40"
              >
                <Globe size={18} />
                {safe("nav.language", "Language")}
              </button>

              {langOpen ? (
                <div className="absolute right-0 mt-2 w-36 overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-lg">
                  <button
                    className="w-full px-4 py-2 text-left text-sm text-slate-200 transition hover:bg-slate-800"
                    onClick={() => {
                      i18n.changeLanguage("en");
                      setLangOpen(false);
                    }}
                  >
                    🇬🇧 English
                  </button>
                  <button
                    className="w-full px-4 py-2 text-left text-sm text-slate-200 transition hover:bg-slate-800"
                    onClick={() => {
                      i18n.changeLanguage("hy");
                      setLangOpen(false);
                    }}
                  >
                    🇦🇲 Armenian
                  </button>
                  <button
                    className="w-full px-4 py-2 text-left text-sm text-slate-200 transition hover:bg-slate-800"
                    onClick={() => {
                      i18n.changeLanguage("ru");
                      setLangOpen(false);
                    }}
                  >
                    🇷🇺 Russian
                  </button>
                </div>
              ) : null}
            </div>

            {!isAuthed ? (
              <div className="flex items-center gap-3">
                <Link
                  to="/signup"
                  className="rounded-xl border border-white/10 px-5 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40"
                >
                  {safe("nav.signup", "Sign Up")}
                </Link>

                <Link
                  to="/signin"
                  className="rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-amber-500/30 transition hover:scale-[1.03] hover:shadow-amber-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/60"
                >
                  {safe("nav.signin", "Sign In")}
                </Link>
              </div>
            ) : (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25"
              >
                <LogOut className="h-4 w-4" />
                {safe("nav.logout", "Log out")}
              </button>
            )}
          </nav>

          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-xl p-2 text-slate-200 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-b border-white/10 bg-slate-950/95 px-5 pb-6 pt-4 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map((item) => renderNavLink(item, () => setOpen(false)))}

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {!isAuthed ? (
                <>
                  <Link
                    to="/signup"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center justify-center rounded-xl border border-white/10 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40"
                  >
                    {safe("nav.signup", "Sign Up")}
                  </Link>
                  <Link
                    to="/signin"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-amber-500/30 transition hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/60"
                  >
                    {safe("nav.signin", "Sign In")}
                  </Link>
                </>
              ) : (
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25"
                >
                  <LogOut className="h-4 w-4" />
                  {safe("nav.logout", "Log out")}
                </button>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
