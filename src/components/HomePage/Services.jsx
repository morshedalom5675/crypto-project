import React from "react";
import { motion } from "framer-motion";
import { Wallet, RefreshCw, ShieldCheck, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Instant Cashout",
    icon: <Wallet className="w-8 h-8 text-primary" />,
    description:
      "We have programmed and handle-free cashout of Bitcoins in Traders can cashout instantly if they are thinking of redeeming Bitcoins as cash without any security issue.",
  },
  {
    title: "Instant Exchange",
    icon: <RefreshCw className="w-8 h-8 text-orange-400" />,
    description:
      "Instant exchange of Bitcoins is possible in Classicbit in into thanks to the integration of this useful feature. Without getting instant exchange of cryptocurrencies without any problem.",
  },
  {
    title: "Encryption",
    icon: <ShieldCheck className="w-8 h-8 text-blue-400" />,
    description:
      "We've made a safe and secure platform. Encryption allows transactions to be involved so that traders can feel safe while exchanging Bitcoins with high-level encryption.",
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-[#010d36] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold tracking-[0.2em] uppercase text-sm"
          >
            Our Best Service
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black mt-3 uppercase tracking-tight"
          >
            Appealing Features of <br className="hidden md:block" /> ZenithX
          </motion.h2>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm flex flex-col items-center text-center group hover:border-primary/50 transition-all duration-300"
            >
              {/* Circular Icon Holder */}
              <div className="w-24 h-24 rounded-full border-4 border-white/10 flex items-center justify-center mb-8 relative">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30 animate-spin-slow"></div>
                <div className="bg-white/10 p-4 rounded-full group-hover:bg-primary/20 transition-colors">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold mb-4 uppercase tracking-wide">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-grow">
                {service.description}
              </p>

              {/* Read More Button */}
              <button className="flex items-center gap-2 px-6 py-2 rounded-full border border-white/20 text-sm font-semibold hover:bg-primary hover:border-primary hover:text-base-100 transition-all">
                Try it now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
