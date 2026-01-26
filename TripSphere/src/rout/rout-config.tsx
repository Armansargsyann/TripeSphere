import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { Signup } from "../conponents/authentication/signup";
import { ForgotPassword } from "../conponents/authentication/forgotpassword";
import { ResetPassword } from "../conponents/authentication/resetpassword";
import Body from "../conponents/head/body";
//import AccountUser from "../conponents/accountuser/accountuser";
//import Adminkey from "../conponents/adminuser/admin-config";
//import  Map  from "../map/map";

//import { ForgotPassword } from "../conponents/authentication/forgotpassword";
//import AboutUs from "../conponents/head/headerButtons/aboutus";
import Layout from "../conponents/head/layout";
import { Signin } from "../conponents/authentication/signin";
import AboutUs from "../conponents/head/headerButtons/aboutus";
import MapFull from "../map/fulmap";
import UserDashboard from "../conponents/accountuser/userfirstpage";
import UserSettings from "../conponents/accountuser/Settingsforall/UserSettings";
import MyTrips from "../conponents/accountuser/tripes/Mytripes";
import CheckUser from "../conponents/accountuser/AccountuserOrAdmin";
import TripDetailsPage from "../conponents/accountuser/tripes/details/TripeDetailsPage";
import CreateTripWizardPage from "../conponents/accountuser/tripes/tripWizard/CreateTripWizardPage";
import RequireAuth from "../conponents/routing/RequireAuth";
import RequireAdmin from "../conponents/routing/RequireAdmin";
import NotFoundPage from "../conponents/common/NotFoundPage";
import AdminStatisticsPage from "../conponents/accountuser/Userpage";
import CommunityPage from "../conponents/accountuser/social/CommunityPage";

// Manual test checklist:
// - Wizard: country -> city -> hotels -> activities -> night-life -> summary completes.
// - Trip-day calls only fire with valid tripId/order/cityId and no 400/500.
// - Admin panel CRUD (country/city/post) succeeds and errors render cleanly.
// - Language switcher updates UI without missing keys.
// - Map markers (countries + cities) open info panel with images.

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Body /> },
      { path: "signin", element: <Signin /> },
      { path: "signup", element: <Signup /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "reset-password", element: <ResetPassword /> },
      { path: "about", element: <AboutUs /> },
      { path: "fullmap", element: <MapFull /> },
      {
        element: <RequireAuth />,
        children: [
          { path: "dashboard", element: <UserDashboard /> },
          { path: "account", element: <CheckUser /> },
          { path: "kl", element: <CheckUser /> },
          { path: "settings", element: <UserSettings /> },
          { path: "trips", element: <MyTrips /> },
          { path: "trips/:id", element: <TripDetailsPage /> },
          { path: "create-trip", element: <CreateTripWizardPage /> },
          { path: "community", element: <CommunityPage /> },
        ],
      },
      {
        element: <RequireAdmin />,
        children: [{ path: "admin/stats", element: <AdminStatisticsPage /> }],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
export default function AppRouter() {
  return <RouterProvider router={router} />;
}
