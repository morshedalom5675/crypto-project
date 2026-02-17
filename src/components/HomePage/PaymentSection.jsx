import React from "react";
import { CheckCircle2, Zap } from "lucide-react";
import { motion } from "framer-motion";

const PaymentSection = () => {
  const methods = [
    {
      name: "bKash",
      logo: "/logos/bkash.svg",
      type: "Personal/Agent",
    },
    {
      name: "Nagad",
      logo: "/logos/nagad.svg",
      type: "Personal/Agent",
    },
    {
      name: "Rocket",
      logo: "/logos/rocket.png",
      type: "Personal",
    },
    {
      name: "Upay",
      logo: "/logos/upay.png",
      type: "Personal",
    },
  ];

  const features = [
    { text: "Instant payment verification", color: "text-purple-500" },
    { text: "Secure local gateway integration", color: "text-cyan-400" },
    { text: "No hidden transaction fees", color: "text-blue-500" },
    { text: "24/7 payment support for users", color: "text-orange-500" },
  ];

  return (
    <section className="py-24 bg-[#010d36] text-white overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold tracking-[0.2em] uppercase text-sm"
          >
            Payment Gateways
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black mt-3 uppercase tracking-tight"
          >
            Local Fast Payment <br className="hidden md:block" /> Solutions
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 order-2 lg:order-1"
          >
            <div className="space-y-6 text-gray-400 leading-relaxed text-sm md:text-base">
              <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
                <Zap size={16} className="fill-current" />
                Quick Transaction
              </div>
              <p>
                To make your trading experience seamless, we have integrated the
                most reliable local payment gateways. You can now deposit and
                withdraw funds instantly using bKash, Nagad, or Rocket without
                any hassle.
              </p>
              <p>
                Our system ensures that every transaction is processed through a
                secure channel. We prioritize your financial safety by
                maintaining a rigorous verification process for all local
                payments.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-4 pt-4 border-t border-white/5">
              <h4 className="font-bold uppercase tracking-wider text-sm mb-6 text-white/90">
                Why use our payment system?
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {features.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 group">
                    <CheckCircle2
                      className={`${item.color} shrink-0 w-6 h-6 transition-transform group-hover:scale-110`}
                    />
                    <span className="text-gray-300 font-medium text-sm leading-snug">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Side: Payment Methods Grid (Colors Removed) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4 md:gap-6 order-1 lg:order-2"
          >
            {methods.map((item, index) => (
              <div
                key={index}
                className="p-6 md:p-8 rounded-xl bg-white shadow-2xl hover:scale-105 transition-all duration-300 group"
              >
                <div className="h-12 md:h-16 w-full flex items-center justify-center mb-6">
                  <img
                    src={item.logo}
                    alt={item.name}
                    className="h-full w-auto object-contain transition-transform duration-300 group-hover:grayscale-0 grayscale-[0.2]"
                  />
                </div>
                <div className="text-center">
                  <h4 className="font-black uppercase tracking-wider text-xs md:text-sm text-slate-900">
                    {item.name}
                  </h4>
                  <p className="text-[10px] text-slate-500 font-bold uppercase mt-1 tracking-tighter">
                    {item.type}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PaymentSection;
