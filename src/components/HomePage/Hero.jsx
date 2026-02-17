import React from "react";
import { motion } from "framer-motion";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowRight,
} from "lucide-react";

const Hero = () => {
  return (
    <div className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#010d36]">
      {/* Background Banner */}
      <div
        className="absolute inset-0 z-0 bg-no-repeat transition-all duration-700"
        style={{
          backgroundImage: "url('/bg-banner.png')",
          backgroundSize: "cover",
          backgroundPosition: "center right",
        }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 z-[1] hero-overlay-dark"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center pt-28 pb-12 lg:pt-32">
          {/* --- বাম পাশ: টেক্সট এবং বাটন (মোবাইলে আলাদাভাবে সাজানো হবে) --- */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* ১. হেডলাইন ও সাব-হেড (মোবাইলে ১ নম্বরে) */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4 md:space-y-6 order-1"
            >
              <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 text-primary rounded-full text-xs md:text-sm font-bold tracking-widest uppercase">
                Welcome to ZenithX
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight uppercase tracking-tighter text-white">
                The Best Platform <br />
                for <span className="text-primary italic">Bitcoins!</span>
              </h1>
              <p className="text-base md:text-lg text-gray-300 max-w-lg leading-relaxed">
                We Have Built An Excellent Platform That Includes Instant
                Cashout, Instant exchange And Other Features Of Bitcoins.
              </p>
            </motion.div>

            {/* ২. মোবাইল ইমেজ (শুধুমাত্র মোবাইলে হেডলাইনের নিচে ২ নম্বরে দেখাবে) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:hidden block py-8 order-2"
            >
              <img
                src="/hero-coins.png"
                alt="ZenithX Coins"
                className="w-[250px] sm:w-[320px] drop-shadow-[0_0_50px_rgba(254,171,37,0.3)]"
              />
            </motion.div>

            {/* ৩. বাটন ও সোশ্যাল লিঙ্ক (মোবাইলে ৩ নম্বরে) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8 mt-8 lg:mt-10 order-3 w-full"
            >
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                <button className="btn btn-primary w-full sm:w-auto px-10 h-14 rounded-xl group border-none text-base-100 font-bold text-lg shadow-lg shadow-primary/30">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
                <button className="btn btn-outline border-white/20 text-white hover:bg-primary hover:border-primary w-full sm:w-auto px-10 h-14 rounded-xl font-bold text-lg">
                  View Markets
                </button>
              </div>

              <div className="space-y-4">
                <p className="uppercase tracking-[0.3em] text-[10px] md:text-xs font-bold text-white/40">
                  Join Our Community:
                </p>
                <div className="flex gap-4 justify-center lg:justify-start">
                  {[Facebook, Twitter, Instagram, Linkedin].map(
                    (Icon, index) => (
                      <a
                        key={index}
                        href="#"
                        className="p-3 bg-white/[0.03] backdrop-blur-md rounded-full text-white/60 hover:text-primary hover:bg-primary/10 transition-all duration-300 border border-white/5 hover:border-primary/30"
                      >
                        <Icon size={18} />
                      </a>
                    ),
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* --- ডান পাশ: কয়েন ইমেজ (শুধুমাত্র ডেস্কটপে দেখাবে) --- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="hidden lg:flex justify-end relative"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <img
                src="/hero-coins.png"
                alt="ZenithX Coins"
                className="lg:w-[550px] drop-shadow-[0_0_50px_rgba(254,171,37,0.3)]"
              />
            </motion.div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 blur-[120px] rounded-full"></div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
