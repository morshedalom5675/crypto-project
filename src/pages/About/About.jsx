import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Target,
  Users,
  Cpu,
  Globe,
  Zap,
  ArrowRight,
  TrendingUp,
  Award,
  CircleDollarSign,
  Wallet, // নিশ্চিত করুন এটি এখানে আছে
} from "lucide-react";

const About = () => {
  const coreValues = [
    {
      title: "Our Mission",
      icon: <Target className="w-8 h-8 text-primary" />,
      desc: "To break the barriers of traditional finance by providing a secure platform for global trading.",
    },
    {
      title: "Global Vision",
      icon: <Globe className="w-8 h-8 text-orange-400" />,
      desc: "Creating a borderless economy where every individual has total control over their digital assets.",
    },
    {
      title: "Advanced Security",
      icon: <ShieldCheck className="w-8 h-8 text-blue-400" />,
      desc: "Military-grade encryption and handle-free security protocols to protect every single transaction.",
    },
  ];

  // Stats Data
  const stats = [
    { label: "Daily Trades", val: "1.2M", icon: TrendingUp },
    { label: "Secure Wallets", val: "450K+", icon: Wallet }, // Wallet এখানে ব্যবহার করা হয়েছে
    { label: "Assets Managed", val: "$2.5B", icon: CircleDollarSign },
    { label: "Market Experts", val: "150+", icon: Award },
  ];

  return (
    <div className="bg-[#010d36] text-white overflow-hidden font-sans">
      {/* --- ১. Hero Section --- */}
      <section className="relative pt-40 pb-20 px-6">
        <div className="absolute inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold tracking-[0.3em] uppercase text-sm"
          >
            Evolution of ZenithX
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black mt-6 uppercase tracking-tighter leading-none"
          >
            Digital{" "}
            <span className="text-primary italic font-outline">Revolution</span>{" "}
            <br /> Starts Here
          </motion.h1>
        </div>
      </section>

      {/* --- ২. Core Values (Services Style Cards with Hover) --- */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {coreValues.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="p-10 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-md flex flex-col items-center text-center group hover:border-primary/50 transition-all duration-500 hover:bg-white/[0.08]"
            >
              <div className="w-28 h-28 rounded-full border-4 border-white/10 flex items-center justify-center mb-8 relative">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/40 animate-[spin_10s_linear_infinite] group-hover:border-primary opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="bg-white/10 p-5 rounded-full group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                  {item.icon}
                </div>
              </div>

              <h3 className="text-2xl font-black mb-4 uppercase tracking-tight group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                {item.desc}
              </p>

              <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary/60 group-hover:text-primary transition-all">
                Read Detail{" "}
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-2 transition-transform"
                />
              </button>
            </motion.div>
          ))}
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10"></div>
      </section>

      {/* --- ৩. Who We Are Section --- */}
      <section className="py-32 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative z-10 space-y-6">
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic">
                Built for <span className="text-primary">Traders</span>, By
                Traders
              </h2>
              <p className="text-gray-400 text-lg leading-loose">
                At ZenithX, we understand that time is money. That's why we've
                engineered a platform that eliminates the latency of traditional
                exchanges.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2 bg-white/5 px-5 py-3 rounded-2xl border border-white/10">
                  <CheckCircle2 size={18} className="text-primary" />
                  <span className="text-xs font-bold uppercase tracking-widest">
                    Licensed Platform
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 px-5 py-3 rounded-2xl border border-white/10">
                  <CheckCircle2 size={18} className="text-primary" />
                  <span className="text-xs font-bold uppercase tracking-widest">
                    24/7 Support
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="lg:order-2"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/10 rounded-[50px] rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
                alt="Data Analytics"
                className="relative rounded-[50px] border border-white/10 shadow-2xl grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- ৪. Stats Grid --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const IconComponent = stat.icon; // আইকন কম্পোনেন্ট অ্যাসাইন করা
            return (
              <div
                key={i}
                className="p-10 rounded-[40px] bg-white/5 border border-white/5 text-center group hover:border-primary/20 transition-all"
              >
                {/* আইকন রেন্ডারিং */}
                <IconComponent
                  size={24}
                  className="mx-auto text-primary/40 group-hover:text-primary mb-4 transition-colors"
                />
                <h3 className="text-4xl font-black tracking-tighter mb-1">
                  {stat.val}
                </h3>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

const CheckCircle2 = ({ size, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export default About;
