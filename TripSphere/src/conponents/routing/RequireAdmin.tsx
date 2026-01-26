import { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { getUser } from "../../features/User/UserAPI";
import LoadingSpinner from "../../ForStyles/Loadingspiner";

export default function RequireAdmin() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { user, loading } = useAppSelector((s) => s.userS);
  const token = localStorage.getItem("Authorization");

  useEffect(() => {
    if (!token || user || loading) return;
    dispatch(getUser());
  }, [dispatch, loading, token, user]);

  if (!token) {
    return <Navigate to="/signin" replace state={{ from: location }} />;
  }

  if (loading && !user) {
    return <LoadingSpinner />;
  }

  if (user?.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
