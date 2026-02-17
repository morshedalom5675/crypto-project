import React, { useState, useEffect } from "react";
import { NavLink } from "react-router";
import {
  Menu,
  X,
  ChevronDown,
  User as UserIcon,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";
import useAuth from "../../Hook/useAuth";
import { ClipLoader } from "react-spinners";
import Logout from "../../pages/Shared/Logout/Logout";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, loading } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Market", path: "/market" },
    { name: "About Us", path: "/about" },
  ];

  const linkStyles = ({ isActive }) =>
    isActive
      ? "text-primary font-bold transition-all"
      : "text-white/80 hover:text-primary transition-all";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 
        
        ${
          isScrolled
            ? "bg-[#010D36] border-b border-white/5 py-3 shadow-2xl"
            : "bg-[#010D36] bg-transparent py-6"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
        {/* --- Logo --- */}
        <NavLink
          to="/"
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-12 h-12 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
            <img
              src="/logo.png"
              alt="ZenithX Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">
            Ex<span className="text-primary">Crypto</span>
          </span>
        </NavLink>

        {/* --- Desktop Nav --- */}
        <div className="hidden lg:flex items-center gap-10">
          <ul className="flex gap-8 text-[13px] font-semibold uppercase tracking-widest">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink to={link.path} className={linkStyles}>
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 border-l border-white/10 pl-10">
            {loading ? (
              <div className="flex justify-center items-center w-24">
                <ClipLoader size={20} color="#00d3f3" />
              </div>
            ) : user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-3 bg-white/5 border border-white/10 p-1 rounded-full hover:bg-white/10 transition-all group"
                >
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-white/10 flex items-center justify-center border border-[#00d3f3]/40 group-hover:border-[#00d3f3] transition-colors">
                    {user?.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt="avatar"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <UserIcon size={20} className="text-[#00d3f3]" />
                    )}
                  </div>
                  <div className="hidden xl:flex flex-col items-start leading-none mr-1 text-left">
                    <span className="text-white text-xs font-bold">
                      Your Account
                    </span>
                    <span className="text-[#00d3f3] text-[9px] font-medium uppercase mt-0.5 flex items-center gap-1">
                      <ShieldCheck size={10} /> Authorized
                    </span>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-gray-500 mr-2 transition-transform duration-300 ${dropdownOpen ? "rotate-180 text-[#00d3f3]" : ""}`}
                  />
                </button>

                {dropdownOpen && (
                  <ul className="absolute right-0 mt-3 w-56 bg-[#010d36] border border-[#00d3f3]/20 rounded-2xl shadow-2xl py-3 z-50 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-2 mb-2 border-b border-white/5">
                      <p className="text-[10px] text-gray-500 uppercase font-bold">
                        Welcome Back
                      </p>
                      <p className="text-sm text-[#00d3f3] font-medium truncate">
                        {user?.displayName || "Zenithian"}
                      </p>
                    </div>
                    <li>
                      <NavLink
                        to="/dashboard"
                        className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-[#00d3f3] hover:text-slate-900 transition-all text-sm font-semibold"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <LayoutDashboard size={18} /> Dashboard
                      </NavLink>
                    </li>
                    <li className="mt-2 pt-2 border-t border-white/5">
                      <Logout />
                    </li>
                  </ul>
                )}
              </div>
            ) : (
              <div className="flex gap-3">
                <NavLink
                  to="/login"
                  className="btn btn-outline border-primary text-primary hover:bg-primary hover:text-base-100 px-6 btn-sm rounded-lg h-10 transition-all font-bold"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="btn btn-primary text-base-100 px-6 btn-sm rounded-lg h-10 border-none shadow-lg shadow-primary/20 hover:scale-105 transition-all font-bold"
                >
                  Register
                </NavLink>
              </div>
            )}
          </div>
        </div>

        {/* --- Mobile Toggle --- */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="text-white p-2 hover:text-[#00d3f3] transition-colors"
          >
            <Menu size={32} />
          </button>
        </div>
      </div>

      {/* --- Mobile Sidebar --- */}
      <div
        className={`fixed top-0 right-0 h-full w-[300px] bg-[#010D36] border-l border-white/10 shadow-2xl transform transition-transform duration-500 ease-in-out z-[60] lg:hidden ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-8 flex flex-col h-full">
          <div className="flex justify-between items-center mb-10 border-b border-white/5 pb-6">
            <span className="text-xl font-bold text-white uppercase tracking-tighter">
              ZenithX
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-white hover:rotate-90 transition-transform duration-300"
            >
              <X size={32} />
            </button>
          </div>
          {/* Mobile Links */}
          <ul className="flex flex-col gap-6 font-semibold text-lg mb-10">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className={linkStyles}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
          {/* Mobile User Section */}
          <div className="mt-auto space-y-4">
            {loading ? (
              <div className="flex justify-center">
                <ClipLoader color="#00d3f3" />
              </div>
            ) : user ? (
              <>
                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-[#00d3f3]/20 mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-[#00d3f3]/30 flex items-center justify-center bg-white/10">
                    {user?.photoURL ? (
                      <img
                        src={user.photoURL}
                        className="w-full h-full object-cover"
                        alt="user"
                      />
                    ) : (
                      <UserIcon size={24} className="text-[#00d3f3]" />
                    )}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-bold truncate w-[140px]">
                      {user?.displayName || "User"}
                    </span>
                    <span className="text-xs text-[#00d3f3] truncate w-[140px]">
                      {user?.email}
                    </span>
                  </div>
                </div>
                <NavLink
                  to="/dashboard"
                  className="btn bg-[#00d3f3] text-slate-900 w-full h-12 rounded-xl border-none font-bold flex items-center justify-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </NavLink>
                <Logout setMobileMenuOpen={setMobileMenuOpen} />
              </>
            ) : (
              <div className="flex flex-col gap-3">
                <NavLink
                  to="/login"
                  className="btn btn-outline border-primary text-white w-full h-12 rounded-xl font-bold flex items-center justify-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="btn btn-primary text-base-100 w-full h-12 rounded-xl border-none font-bold flex items-center justify-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Register Now
                </NavLink>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm lg:hidden z-50 transition-all"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}
    </nav>
  );
};

export default Navbar;
