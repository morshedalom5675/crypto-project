import React from "react";
import useAuth from "../../Hook/useAuth";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  User,
  Mail,
  ShieldCheck,
  Calendar,
  Settings,
  Phone,
  ArrowUpRight,
  ExternalLink,
  Lock,
  Zap,
} from "lucide-react";

const Profile = () => {
  const { user } = useAuth();

  // ইউজার ডাটা ফেচ করা
  const { data: userData = {}, isLoading } = useQuery({
    queryKey: ["user-profile", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_backend_URL}/user/${user?.email}`,
      );
      return res.data;
    },
  });

  if (isLoading)
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#050811]">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#050811] text-white p-4 md:p-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* --- বাম কলাম: Identity Card --- */}
        <div className="lg:col-span-4 space-y-6">
          <div className="relative overflow-hidden bg-gradient-to-b from-white/10 to-transparent border border-white/10 rounded-[45px] p-8 text-center backdrop-blur-xl">
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/20 blur-[100px] rounded-full"></div>

            {/* Profile Image */}
            <div className="relative mx-auto w-40 h-40 mb-6">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/40 animate-[spin_15s_linear_infinite]"></div>
              <div className="p-2 relative w-full h-full">
                <img
                  src={
                    userData?.image ||
                    user?.photoURL ||
                    "https://i.ibb.co/v396D9K/user-placeholder.png"
                  }
                  className="w-full h-full object-cover rounded-full border-4 border-[#0a0f1d] shadow-2xl"
                  alt="profile"
                />
              </div>
            </div>

            <h2 className="text-3xl font-black tracking-tighter capitalize">
              {userData?.name || user?.displayName}
            </h2>
            <div className="mt-2 inline-flex items-center gap-2 px-4 py-1 bg-primary/10 border border-primary/20 rounded-full">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em]">
                {userData?.role || "Member"}
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 gap-4">
              <div className="text-left bg-white/5 p-4 rounded-3xl">
                <p className="text-[10px] text-gray-500 uppercase font-black mb-1">
                  Status
                </p>
                <p className="text-sm font-bold flex items-center gap-1 text-green-400">
                  <ShieldCheck size={14} /> Verified
                </p>
              </div>
              <div className="text-left bg-white/5 p-4 rounded-3xl">
                <p className="text-[10px] text-gray-500 uppercase font-black mb-1">
                  Member Since
                </p>
                <p className="text-sm font-bold text-blue-400">
                  {user?.metadata?.creationTime
                    ? new Date(user?.metadata?.creationTime).getFullYear()
                    : "2024"}
                </p>
              </div>
            </div>
          </div>

          {/* Balance Display */}
          <div className="bg-primary p-8 rounded-[45px] text-black relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
              <Zap size={100} fill="currentColor" />
            </div>
            <p className="text-xs font-black uppercase tracking-widest opacity-70">
              Available Assets
            </p>
            <h3 className="text-5xl font-black mt-2 tracking-tighter">
              ${userData?.balance || 0}
            </h3>
            <p className="mt-4 text-[10px] font-bold uppercase border-t border-black/10 pt-4 italic">
              * Real-time portfolio valuation
            </p>
          </div>
        </div>

        {/* --- ডান কলাম: Account Information --- */}
        <div className="lg:col-span-8">
          <div className="bg-[#0a0f1d] border border-white/10 rounded-[45px] p-6 md:p-12 h-full shadow-2xl relative overflow-hidden">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h3 className="text-4xl font-black tracking-tight flex items-center gap-3">
                  Account Details <Lock className="text-primary" size={24} />
                </h3>
                <p className="text-gray-500 text-sm mt-1 font-medium">
                  Your personal and contact information is secured.
                </p>
              </div>
              <div className="hidden md:block">
                <Settings
                  className="text-white/10 animate-[spin_4s_linear_infinite]"
                  size={40}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Name Display */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                  <User size={14} className="text-primary" /> Full Name
                </label>
                <div className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-5 text-white font-bold">
                  {userData?.name || "N/A"}
                </div>
              </div>

              {/* Phone Display */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                  <Phone size={14} className="text-primary" /> Phone Number
                </label>
                <div className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-5 text-white font-bold italic">
                  {userData?.phone || "Not Provided"}
                </div>
              </div>

              {/* Email Display */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                  <Mail size={14} className="text-primary" /> Registered Email
                </label>
                <div className="flex items-center justify-between w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-5 text-gray-400 font-bold">
                  <span>{user?.email}</span>
                  <ShieldCheck size={18} className="text-green-500" />
                </div>
              </div>
            </div>

            {/* Bottom Insight Grid */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-white/5 rounded-[35px] border border-white/5 flex items-center justify-between group cursor-pointer hover:bg-white/10 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-500">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
                      Last Login
                    </p>
                    <p className="text-xs font-bold">
                      {new Date().toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <ExternalLink
                  size={16}
                  className="text-gray-600 group-hover:text-primary transition-colors"
                />
              </div>

              <div className="p-6 bg-white/5 rounded-[35px] border border-white/5 flex items-center justify-between group cursor-pointer hover:bg-white/10 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary">
                    <Settings size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
                      Security Type
                    </p>
                    <p className="text-xs font-bold text-primary uppercase">
                      OAuth 2.0 Secure
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-gray-600 group-hover:text-primary transition-colors"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
