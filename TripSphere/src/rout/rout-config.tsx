import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { Signup } from "../conponents/authentication/signup";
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
import AdminUser from "../conponents/accountuser/accountuser";

const router = createBrowserRouter([
  { path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Body /> },
      { path: "signin", element: <Signin /> },
      { path: "signup", element: <Signup /> },
      {path: "about", element: <AboutUs/>},
      { path: "fullmap", element: <MapFull /> },
      { path: "dashboard", element: <UserDashboard /> },
      {path: "kl", element:<AdminUser/>}


    ],


  }
]);

export default function AppRouter() {
 
  return <RouterProvider router={router} />;
}