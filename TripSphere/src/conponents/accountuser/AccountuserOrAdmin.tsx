import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { getUser } from "../../features/User/UserAPI";
import LoadingSpinner from "../../ForStyles/Loadingspiner";
import AdminPanel from "../adminuser/AdminPanel";
//import Userpage from "./Userpage";
import UserDashboard from "./userfirstpage";

export default function CheckUser() {
  const dispatch = useAppDispatch();
  const {  user, loading } = useAppSelector((state) => state.userS);
  const token = localStorage.getItem("Authorization");

  useEffect(() => {
    if (!token || user || loading) return;
    dispatch(getUser());
  }, [dispatch, loading, token, user]);

  if (loading) return <LoadingSpinner />;

  if (!user) return <UserDashboard />;

  if (user?.role === "admin") return <AdminPanel />;

  return <UserDashboard/>;
}
