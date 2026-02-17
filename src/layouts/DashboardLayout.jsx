import React, { useState } from "react";
import { Outlet, NavLink } from "react-router";
import {
  LayoutDashboard,
  History,
  UserCircle,
  Menu,
  Coins,
  SquareUserRound,
  CircleDollarSign,
  Users,
  Handshake,
} from "lucide-react";
import useAuth from "../Hook/useAuth";
import Logout from "../pages/Shared/Logout/Logout";
import useRole from "../Hook/useRole";

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user } = useAuth();
  const { role } = useRole();

  const navItems = [
    // (Common)
    {
      name: "Overview",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },

    //  (User Role)
    ...(role === "User"
      ? [
          {
            name: "Buy Coins",
            path: "/dashboard/buy-coins",
            icon: <Coins size={20} />,
          },
          {
            name: "History & Wallet",
            path: "/dashboard/history",
            icon: <History size={20} />,
          },
          {
            name: "Become a Seller",
            path: "/dashboard/become-seller",
            icon: <SquareUserRound size={20} />,
          },
        ]
      : []),

    // admin or seller (Admin Role)
    ...(role === "Admin" || role === "seller"
      ? [
          {
            name: "Manage Payments",
            path: "/dashboard/payment",
            icon: <CircleDollarSign size={20} />,
          },
          {
            name: "Manage Users",
            path: "/dashboard/users",
            icon: <Users size={20} />,
          },
          {
            name: "Seller Request",
            path: "/dashboard/seller-request",
            icon: <Handshake size={20} />,
          },
        ]
      : []),

    // profile (Common)
    {
      name: "Profile",
      path: "/dashboard/profile",
      icon: <UserCircle size={20} />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#01071e] text-slate-200 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-[#010d36]/90 backdrop-blur-xl border-r border-white/10 
        transform transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="h-full flex flex-col p-4">
          {/* Logo Section */}
          <NavLink to="/" className="flex items-center gap-3 mb-8 px-2">
            <div className="w-10 h-10">
              <img
                src="/logo.png"
                alt="Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-xl font-bold text-white  tracking-tighter">
              Ex<span className="text-primary">Crypto</span>
            </span>
          </NavLink>

          {/* Role Badge */}
          <div className="mb-6 px-4 py-1 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-[10px] text-primary font-black uppercase text-center tracking-widest">
              {role === "Admin"
                ? "🛡️ Admin Access"
                : role === "seller"
                  ? "🛍️ Seller Access"
                  : "👤 User Account"}
            </p>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={() => setIsSidebarOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${
                    isActive
                      ? "bg-primary text-[#01071e] font-bold shadow-lg shadow-primary/20"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }
                `}
              >
                {item.icon}
                <span className="text-sm">{item.name}</span>
              </NavLink>
            ))}
          </nav>

          {/* Bottom Profile & Logout */}
          <div className="pt-4 border-t border-white/10">
            <div className="flex items-center gap-3 px-2 mb-4">
              <img
                src={user?.photoURL || "/default-avatar.png"}
                className="w-10 h-10 rounded-full border border-primary/20 object-cover"
                alt="profile"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {user?.displayName}
                </p>
                <p className="text-[10px] text-gray-500 uppercase">{role}</p>
              </div>
            </div>
            <Logout />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Mobile Navbar */}
        <header className="h-16 flex items-center px-4 lg:hidden border-b border-white/5">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-gray-400"
          >
            <Menu size={24} />
          </button>
          <span className="ml-4 font-bold text-white">ZenithX Dashboard</span>
        </header>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
