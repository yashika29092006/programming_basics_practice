// dynamic import
// import { lazy } from 'react';
// const Home = lazy(() => import("../pages/Home.jsx"))
// const Dashboard = lazy (()=>import ("../pages/Dashboard.jsx"))
// const MainLayout = lazy(() => import("../layout/mainLayout.jsx"))
// const Content = lazy(() => import("../pages/Content..jsx"))
import Home from '../pages/Home.jsx';
import Dashboard from "../pages/Dashboard.jsx";
import MainLayout from "../layout/MainLayout.jsx";
import Content from "../pages/Content..jsx";
import Products from '../pages/Products.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';

const mainRouter = {
  path: "/",
  element: <MainLayout />,
  children: [
    {
      path: "/home",
      element: <Home />,
    },
    {
      path: "dashboard",
      element: (
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      ),
    },
    {
      path: "content",
      element: <Content />,
    },
    {
      path: "Products",
      element: <Products />,
    },
  ],
};

// export const mainRouter = {
//     Home,Dashboard,MainLayout
// };
export default mainRouter;