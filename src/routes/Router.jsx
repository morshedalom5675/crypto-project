import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/Mainlayout";
import Home from "../pages/Home/Home";
import Market from "../pages/Market/Market";
import Login from "../pages/Shared/Login/Login";
import Register from "../pages/Shared/Register/Register";
import About from "../pages/About/About";
import NotFound from "../components/Others/NotFound";
import DashboardLayout from "../layouts/DashboardLayout";
import BuyCoins from "../Dashboard/Users/BuyCoins";
import MyWallet from "../Dashboard/Users/MyWallet";
import BecomeSeller from "../Dashboard/Users/BecomeSeller";
import SellerRequests from "../Dashboard/Admin/SellerRequests";
import ManageUsers from "../Dashboard/Admin/ManageUsers";
import ManagePayments from "../Dashboard/Admin/ManagePayment";
import Profile from "../Dashboard/All/Profile";
import DashboardIndex from "../Dashboard/All/DashboardIndex";

const Router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement: <NotFound></NotFound>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "about",
        Component: About,
      },
      {
        path: "market",
        Component: Market,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
  {
    path: "dashboard",
    element: <DashboardLayout></DashboardLayout>,
    children: [
      {
        path: "/dashboard",
        Component: DashboardIndex,
      },
      {
        path: "/dashboard/profile",
        Component: Profile,
      },
      {
        path: "/dashboard/buy-coins",
        Component: BuyCoins,
      },
      {
        path: "/dashboard/history",
        Component: MyWallet,
      },
      {
        path: "/dashboard/become-seller",
        Component: BecomeSeller,
      },
      {
        path: "/dashboard/payment",
        Component: ManagePayments,
      },
      {
        path: "/dashboard/users",
        Component: ManageUsers,
      },
      {
        path: "/dashboard/seller-request",
        Component: SellerRequests,
      },
    ],
  },
]);

export default Router;
