import React from "react";
import useAuth from "../../Hook/useAuth";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  Wallet,
  TrendingUp,
  ArrowDownLeft,
  ArrowUpRight,
  History,
  Zap,
  Activity,
  PieChart as PieIcon,
  PlusCircle,
  ArrowRight,
  Clock,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const DashboardIndex = () => {
  const { user } = useAuth();

  const backendUrl = import.meta.env.VITE_backend_URL;

  // ১. ইউজার প্রোফাইল ও ব্যালেন্স ফেচ
  const { data: userData = {}, isLoading: userLoading } = useQuery({
    queryKey: ["user-profile", user?.email],
    queryFn: async () => {
      const res = await axios.get(`${backendUrl}/user/${user?.email}`);
      return res.data;
    },
  });

  // ২. ট্রানজেকশন হিস্ট্রি ফেচ
  const { data: payments = [], isLoading: payLoading } = useQuery({
    queryKey: ["my-payments", user?.email],
    queryFn: async () => {
      const res = await axios.get(`${backendUrl}/my-payments/${user?.email}`);
      return res.data;
    },
  });

  // ৩. চার্ট ডাটা (এরিয়া চার্ট)
  const areaData = [
    { name: "Jan", val: 4000 },
    { name: "Feb", val: 3000 },
    { name: "Mar", val: 5000 },
    { name: "Apr", val: 4500 },
    { name: "May", val: 6000 },
    { name: "Jun", val: 8500 },
  ];

  // ৪. পোর্টফোলিও ডিস্ট্রিবিউশন (পাই চার্ট)
  const pieData = [
    { name: "Available", value: userData?.balance || 0 },
    { name: "Invested", value: 1200 }, // ডামি ইনভেস্টমেন্ট ডাটা
    { name: "Reserved", value: 500 },
  ];
  const COLORS = ["#FEAB25", "#3b82f6", "#10b981"];

  if (userLoading || payLoading)
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );

  return (
    <div className="p-4 md:p-6 space-y-8 bg-[#050811] min-h-screen text-white">
      {/* Header & Quick Action */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">
            System <span className="text-primary">Overview</span>
          </h1>
          <p className="text-gray-500 text-sm font-medium">
            Monitoring your crypto assets and transactions.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-xs font-bold hover:bg-white/10 transition-all">
            <PlusCircle size={16} /> Deposit
          </button>
          <button className="bg-primary text-black px-4 py-2 rounded-xl text-xs font-black uppercase hover:shadow-[0_0_20px_rgba(254,171,37,0.3)] transition-all">
            Exchange
          </button>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            label: "Net Balance",
            val: `$${userData?.balance || 0}`,
            icon: Wallet,
            color: "text-primary",
            bg: "bg-primary/10",
          },
          {
            label: "Total Transactions",
            val: payments?.length || 0,
            icon: History,
            color: "text-blue-500",
            bg: "bg-blue-500/10",
          },
          {
            label: "Active Orders",
            val: "03",
            icon: Zap,
            color: "text-green-500",
            bg: "bg-green-500/10",
          },
          {
            label: "Market Status",
            val: "Bullish",
            icon: Activity,
            color: "text-purple-500",
            bg: "bg-purple-500/10",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-[#0a0f1d] border border-white/5 p-6 rounded-[30px] hover:border-primary/20 transition-all group"
          >
            <div
              className={`w-12 h-12 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
            >
              <item.icon size={24} />
            </div>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
              {item.label}
            </p>
            <h3 className="text-2xl font-black mt-1 tracking-tight">
              {item.val}
            </h3>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Growth Chart */}
        <div className="lg:col-span-8 bg-[#0a0f1d] border border-white/5 rounded-[40px] p-6 md:p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-black text-lg flex items-center gap-2">
              <TrendingUp className="text-primary" /> Asset Growth
            </h3>
            <div className="text-[10px] font-bold text-gray-500 bg-white/5 px-3 py-1 rounded-full uppercase">
              Live Feed
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData}>
                <defs>
                  <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FEAB25" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#FEAB25" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#ffffff05"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  stroke="#444"
                  fontSize={11}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0a0f1d",
                    border: "1px solid #333",
                    borderRadius: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="val"
                  stroke="#FEAB25"
                  strokeWidth={3}
                  fill="url(#colorPrimary)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Portfolio Distribution */}
        <div className="lg:col-span-4 bg-[#0a0f1d] border border-white/5 rounded-[40px] p-8 flex flex-col items-center justify-center">
          <h3 className="font-black text-lg self-start mb-6 flex items-center gap-2">
            <PieIcon className="text-blue-500" /> Allocation
          </h3>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      stroke="none"
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-center text-gray-500 font-bold mt-4">
            Total Market Value Calculated in Real-time
          </p>
        </div>
      </div>

      {/* Bottom Section: Recent Transactions & Watchlist */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Transaction Table */}
        <div className="bg-[#0a0f1d] border border-white/5 rounded-[40px] p-6 md:p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-black text-lg">Recent Activities</h3>
            <button className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="space-y-4">
            {payments.slice(0, 4).map((pay, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-2 rounded-xl ${pay.status === "approved" ? "text-green-500 bg-green-500/10" : "text-yellow-500 bg-yellow-500/10"}`}
                  >
                    {pay.status === "approved" ? (
                      <ArrowDownLeft size={20} />
                    ) : (
                      <Clock size={20} />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-black uppercase">{pay.status}</p>
                    <p className="text-[10px] text-gray-500 font-bold">
                      {new Date(pay.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <p className="font-black text-sm text-white">${pay.amount}</p>
              </div>
            ))}
            {payments.length === 0 && (
              <p className="text-center text-gray-600 py-6 italic text-sm">
                No recent transactions
              </p>
            )}
          </div>
        </div>

        {/* Mini Watchlist / Market Trends */}
        <div className="bg-[#0a0f1d] border border-white/5 rounded-[40px] p-8">
          <h3 className="font-black text-lg mb-6">Market Trends</h3>
          <div className="space-y-5">
            {[
              {
                name: "Bitcoin",
                symbol: "BTC",
                price: "64,230.50",
                change: "+2.4%",
              },
              {
                name: "Ethereum",
                symbol: "ETH",
                price: "3,450.12",
                change: "-0.8%",
              },
              {
                name: "Solana",
                symbol: "SOL",
                price: "145.90",
                change: "+10.2%",
              },
              {
                name: "ZenithX Token",
                symbol: "ZNX",
                price: "1.25",
                change: "+0.0%",
              },
            ].map((coin, i) => (
              <div key={i} className="flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center font-black text-[10px] group-hover:border-primary transition-all border border-transparent">
                    {coin.symbol}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{coin.name}</p>
                    <p className="text-[10px] text-gray-500 font-black">
                      {coin.symbol}/USD
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black">${coin.price}</p>
                  <p
                    className={`text-[10px] font-bold ${coin.change.startsWith("+") ? "text-green-500" : "text-red-500"}`}
                  >
                    {coin.change}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardIndex;
