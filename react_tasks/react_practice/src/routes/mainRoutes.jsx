import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import ApplyLeave from "../pages/ApplyLeave";
import MyAttendance from "../pages/MyAttendance";
import MyProfile from "../pages/MyProfile";

const mainRoutes = {
  path: "/",
  element: <MainLayout />,
  children: [
    {
      path:"home",
      element: <Home />,
    },
    {
      path: "apply-leave",
      element: <ApplyLeave />,
    },
    {
      path: "attendance",
      element: <MyAttendance />,
    },
    {
      path: "profile",
      element: <MyProfile />,
    },
  ],
};

export default mainRoutes;
