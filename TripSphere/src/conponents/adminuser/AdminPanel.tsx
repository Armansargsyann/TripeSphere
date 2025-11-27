import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Globe,
  MapPin,
  Search,
} from "lucide-react";

import AddCountry from "../adminuser/postcountry";
import AddCity from "../adminuser/postcity";
import { useSelector } from "react-redux";

import Userpage from "../accountuser/Userpage";
import SearchUser from "../accountuser/config/searchUser";
import type { UserState } from "../../types/signup";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState(
    () => sessionStorage.getItem("adminTab") || "dashboard"
  );

  const username = useSelector((s: UserState) => s.user?.username ?? "");

  const CORE_COLOR =
    "bg-indigo-600/90 hover:bg-indigo-500 shadow-[0_10px_40px_rgba(79,70,229,0.55)]";

  const buttons = [
    { id: "dashboard", label: "Dashboard", icon: <BarChart3 className="w-5 h-5" />, color: CORE_COLOR },
    { id: "addCountry", label: "Add Country", icon: <Globe className="w-5 h-5" />, color: CORE_COLOR },
    { id: "addCity", label: "Add City", icon: <MapPin className="w-5 h-5" />, color: CORE_COLOR },
    { id: "searchUser", label: "Search User", icon: <Search className="w-5 h-5" />, color: CORE_COLOR },
  ];

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-50 overflow-hidden flex">
      
      
      <motion.aside
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-72 bg-slate-900/80 border-r border-white/10 shadow-xl flex flex-col py-8 backdrop-blur-2xl"
      >
        <div className="w-full px-5 mb-6">
          <div className="bg-slate-800/70 border border-white/10 rounded-xl p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-400 to-cyan-400 flex items-center justify-center text-lg font-semibold">
              {username?.[0]?.toUpperCase() || "A"}
            </div>
            <div>
              <span className="text-sm font-semibold">{username}</span>
              <span className="block text-[11px] text-slate-400 uppercase">ADMIN</span>
            </div>
          </div>
        </div>

        <div className="w-full px-5 flex flex-col gap-2">
          {buttons.map((btn) => (
            <motion.button
              key={btn.id}
              onClick={() => {
                setActiveTab(btn.id);
                sessionStorage.setItem("adminTab", btn.id);
              }}
              whileHover={{ scale: 1.02 }}
              className={`flex items-center justify-between text-sm py-2.5 px-4 rounded-xl
                ${
                  activeTab === btn.id
                    ? `${btn.color} ring-2 ring-indigo-300/70`
                    : "bg-slate-800/80 hover:bg-slate-700/90 border border-slate-700/60"
                }`}
            >
              <span className="flex items-center gap-3">{btn.icon} {btn.label}</span>
              {activeTab === btn.id && <span className="w-2 h-2 rounded-full bg-emerald-300" />}
            </motion.button>
          ))}
        </div>
      </motion.aside>

      
 
      <main className="flex-1 px-8 py-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-slate-900/80 border border-white/10 rounded-3xl p-8 w-full max-w-6xl mx-auto shadow-[0_30px_90px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
        >

          <h2 className="text-4xl font-extrabold mb-6 bg-gradient-to-r from-indigo-300 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
            {activeTab === "dashboard" && "Welcome, Admin"}
            {activeTab === "addCountry" && "Add Country"}
            {activeTab === "addCity" && "Add City"}
            {activeTab === "searchUser" && "Search User"}
          </h2>

          {/**  ❗ VARIANT 2 — NO UNMOUNT, ONLY HIDE/SHOW  **/}

          <div style={{ display: activeTab === "dashboard" ? "block" : "none" }}>
            <Userpage />
          </div>

          <div style={{ display: activeTab === "addCountry" ? "block" : "none" }}>
            <AddCountry />
          </div>

          <div style={{ display: activeTab === "addCity" ? "block" : "none" }}>
            <AddCity />
          </div>

          <div style={{ display: activeTab === "searchUser" ? "block" : "none" }}>
            <SearchUser />
          </div>

        </motion.div>
      </main>
    </div>
  );
}
