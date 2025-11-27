
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Top20Countries from "../../ForStyles/top20countres";
import type { IUser } from "../../types/user";
import { useEffect, useState } from "react";
import { getUser } from "../../features/User/UserAPI";
import { useAppDispatch } from "../../app/hooks";

export default function UserDashboard() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
    const[user, setUser] = useState<IUser | null>(null)
    useEffect(()=> {
  fetchUser()
    },[])
     const fetchUser = async () => {
    const res = await dispatch(getUser()).unwrap();
    setUser(res);
  };
  console.log(user)
  const safe = (key: string, fallback: string) =>
    t(key) !== key ? t(key) : fallback;

  const avatar =
    user?.avatar && user.avatar !== ""
      ? user.avatar
      : "/default-avatar.png";

  return (
    <section className="relative min-h-screen pt-28 pb-20 px-4 md:px-10">
      <div className="absolute inset-0 overflow-hidden">
        <img
        
          src="/jpg3.jpg"
          className="w-full h-full object-cover opacity-50"
          alt="travel background"
        />
        <div className="absolute inset-0 bg-slate-950/70" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="mb-12 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl p-8 shadow-[0_20px_60px_rgba(0,0,0,0.65)] flex flex-col sm:flex-row items-center gap-8">
          <img
          onClick={() => navigate("/kl")}
            src={avatar}
            alt="avatar"
            className="w-28 h-28 rounded-full object-cover border-2 border-white/20 shadow-lg"
          />
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-100">
              {safe("dashboard.welcomeTitle", "Welcome back,")}
              <span className="text-cyan-300">
                {user?.username ? ` ${user.username}` : ""}
              </span>{" "}
              👋
            </h1>
            <p className="text-slate-300 mt-2 text-sm md:text-base">
              {safe(
                "dashboard.subtitle",
                "Ready to continue your journey?"
              )}
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-14">
          <div className="rounded-2xl bg-slate-900/70 border border-white/10 p-6 text-center shadow">
            <p className="text-4xl font-bold text-cyan-300">12</p>
            <p className="text-slate-300 text-sm mt-2">
              {safe(
                "dashboard.stats.countries",
                "Countries explored"
              )}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900/70 border border-white/10 p-6 text-center shadow">
            <p className="text-4xl font-bold text-purple-300">34</p>
            <p className="text-slate-300 text-sm mt-2">
              {safe(
                "dashboard.stats.cities",
                "Cities visited"
              )}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900/70 border border-white/10 p-6 text-center shadow">
            <p className="text-4xl font-bold text-amber-300">8</p>
            <p className="text-slate-300 text-sm mt-2">
              {safe(
                "dashboard.stats.favorites",
                "Favorites saved"
              )}
            </p>
          </div>
        </div>

        <div className="rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl p-8 shadow-[0_20px_60px_rgba(0,0,0,0.85)] mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl md:text-2xl font-bold text-slate-50">
              {safe(
                "dashboard.recommendedTitle",
                "Recommended for you"
              )}
            </h2>
            <Link
              to="/countries"
              className="text-cyan-300 hover:text-cyan-200 transition text-sm"
            >
              {safe("dashboard.seeAll", "See all →")}
            </Link>
          </div>

          <Top20Countries />
        </div>

        <div className="text-center">
          <Link
            to="/map"
            className="inline-block px-8 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-900 font-semibold shadow-lg shadow-amber-500/30 hover:scale-[1.03] transition"
          >
            {safe(
              "dashboard.cta",
              "Continue Exploring 🌍"
            )}
          </Link>
        </div>
      </div>
    </section>
  );
}


