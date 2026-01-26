import Top20Countries from "../../ForStyles/top20countres";
import { useAppSelector } from "../../app/hooks";
import { useNavigate } from "react-router-dom";
import getImageSrc from "../../utils/getImageSrc";

export default function UserDashboard() {
  const { user } = useAppSelector((s) => s.userS);
  const navigate = useNavigate();
  const avatar = getImageSrc(user?.avatar, "/default-avatar.png");
  return (
    <section className="relative min-h-screen pt-28 pb-20 px-4 md:px-10">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={getImageSrc(undefined, "/jpg3.jpg")}
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-slate-950/70" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="mb-12 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl p-8 shadow-[0_20px_60px_rgba(0,0,0,0.65)] flex flex-col sm:flex-row items-center gap-8">
          <img
            src={avatar}
            className="w-28 h-28 rounded-full object-cover border-2 border-white/20 shadow-lg"
          />
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-100">
              Welcome back,
              <span className="text-cyan-300"> {user?.username}</span> 👋
            </h1>
          </div>
        </div>

        <Top20Countries />
        <div className="text-center mt-10">
          <button
            onClick={() => navigate("/trips")}
            className="
      inline-flex items-center gap-3
      px-8 py-3.5 
      rounded-2xl 
      bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 
      text-slate-900 font-extrabold 
      shadow-xl shadow-cyan-500/30 
      hover:shadow-cyan-400/40
      hover:scale-[1.04] 
      active:scale-[0.98]
      transition-all duration-300
      backdrop-blur-xl
    "
          >
            🌍 Manage My Trips
          </button>
        </div>
      </div>
    </section>
  );
}
