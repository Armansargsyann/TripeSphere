/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { getUser } from "../../features/User/UserAPI";
import LoadingSpinner from "../../ForStyles/Loadingspiner";
import AdminPanel from "../adminuser/AdminPanel";
import type { IUser } from "../../types/user";
import Userpage from "./Userpage";
import UserDashboard from "./userfirstpage";

export default function AdminUser() {
  const[user, setUser] = useState<IUser | null>(null)
  useEffect(()=> {
fetchUser()
  },[])
  
  const loading = useAppSelector((state) =>state.user.loading )
  const dispatch = useAppDispatch()
   const fetchUser = async () => {
  const res =  await dispatch(getUser())
   setUser(res.payload as IUser)
  }
  if (loading) return <LoadingSpinner />;

 
  if (!user) return <UserDashboard/>;

  console.log(user.role)
  
  if (user.role === "admin") return <AdminPanel />;

  return <Userpage />;
}
