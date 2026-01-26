import { useState } from "react";
import {
  Globe2,
  LayoutDashboard,
  MapPin,
  Search,
  Settings,
  Flag,
  Building2,
} from "lucide-react";

import AddCountry from "../adminuser/Countries/AddCountry";
import ManageCountries from "./Countries/ManageCountries";
import { useSelector } from "react-redux";
import SearchUser from "../accountuser/config/searchUser";
import type { UserState } from "../../types/signup";
import AdminSettings from "./Settings/AdminSettings";
import AddCity from "./Cities/AddCity";
import ManageCities from "./Cities/ManageCities";
import AdminLayout from "./Layout/AdminLayout";
import AdminDashboard from "./Dashboard/AdminDashboard";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState(
    () => sessionStorage.getItem("adminTab") || "dashboard"
  );

  const username = useSelector((s: UserState) => s.user?.username ?? "");

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: "addCountry", label: "Add Country", icon: <Flag className="h-4 w-4" /> },
    { id: "manageCountries", label: "Manage Countries", icon: <Globe2 className="h-4 w-4" /> },
    { id: "addCity", label: "Add City", icon: <MapPin className="h-4 w-4" /> },
    { id: "manageCities", label: "Manage Cities", icon: <Building2 className="h-4 w-4" /> },
    { id: "searchUser", label: "Search User", icon: <Search className="h-4 w-4" /> },
    { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
  ];

  const setTab = (tab: string) => {
    setActiveTab(tab);
    sessionStorage.setItem("adminTab", tab);
  };

  return (
    <AdminLayout
      username={username}
      activeTab={activeTab}
      onTabChange={setTab}
      navItems={navItems}
    >
      {activeTab === "dashboard" ? (
        <AdminDashboard />
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_55px_rgba(0,0,0,0.35)]">
            <h2 className="text-2xl font-semibold text-white">
              {activeTab === "addCountry" && "Add Country"}
              {activeTab === "manageCountries" && "Manage Countries"}
              {activeTab === "addCity" && "Add City"}
              {activeTab === "manageCities" && "Manage Cities"}
              {activeTab === "searchUser" && "Search User"}
              {activeTab === "settings" && "Admin Settings"}
            </h2>
            <p className="mt-2 text-sm text-slate-300/70">
              Update TripSphere data with the tools below.
            </p>
          </div>

          {activeTab === "addCountry" && <AddCountry />}
          {activeTab === "manageCountries" && <ManageCountries />}
          {activeTab === "addCity" && <AddCity />}
          {activeTab === "manageCities" && <ManageCities />}
          {activeTab === "searchUser" && <SearchUser />}
          {activeTab === "settings" && <AdminSettings />}
        </div>
      )}
    </AdminLayout>
  );
}
