import React from "react";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const Features = () => {
  const benefits = [
    { text: "Flawless BTC trading", color: "text-purple-500" },
    { text: "Instant exchange of Bitcoins", color: "text-cyan-400" },
    { text: "Instant cashout of Bitcoins", color: "text-blue-500" },
    {
      text: "Owners of cryptocurrency keep their coins in ICO",
      color: "text-orange-500",
    },
  ];

  return (
    <section className="py-20 bg-[#010d36] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold tracking-[0.2em] uppercase text-sm"
          >
            Our Best Features
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black mt-3 uppercase tracking-tight"
          >
            The Best Platform For <br className="hidden md:block" /> Trading
            Bitcoins
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Illustration Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            {/* আপনার পাবলিক ফোল্ডারের ইমেজ পাথ এখানে দিন */}
            <img
              src="/image.png"
              alt="Trading Features"
              className="w-full max-w-[500px] h-auto object-contain drop-shadow-[0_0_30px_rgba(254,171,37,0.1)]"
            />
          </motion.div>

          {/* Right Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4 text-gray-400 leading-relaxed text-sm md:text-base">
              <p>
                We've been aiming to build a useful, safe and fast platform for
                trading Bitcoins with full technical support. This will include
                easy Bitcoin payments integration and even a digital arbitration
                system to solve disputes between users and users. We've made a
                reliable solution for the investors.
              </p>
              <p>
                Interested in cryptocurrency and looking for a trustworthy
                blockchain which includes options like trading, exchanging and
                swapping cryptocurrencies. After all, we want everyone to take
                interest in BTC trading with the help of our reliable website
                cum blockchain.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-4 pt-4">
              <h4 className="font-bold uppercase tracking-wider text-sm mb-6 text-white/90">
                Benefits of our btc trading platform:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {benefits.map((item, index) => (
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
        </div>
      </div>
    </section>
  );
};

export default Features;
