import React from "react";
import { motion } from "framer-motion";

const roadmapData = [
  {
    title: "Create Account",
    description:
      "Start your journey by registering with your mobile number. Complete a quick and secure verification process to ensure the safety of your funds and identity.",
    date: "Step - 01",
    position: "left",
  },
  {
    title: "Choose Amount",
    description:
      "Select the specific amount of cryptocurrency you wish to buy or sell. Our platform provides real-time market rates to help you make the best decision for your investment.",
    date: "Step - 02",
    position: "right",
    isCurrent: true, // ইউজারের বর্তমান ধাপ বোঝাতে
  },
  {
    title: "Make Payment",
    description:
      "Send your payment securely through our supported local gateways including bKash, Rocket, Nagad, or Upay. It's fast, reliable, and tailored for Bangladeshi users.",
    date: "Step - 03",
    position: "left",
  },
  {
    title: "Get Crypto",
    description:
      "Once our admin confirms your payment, your crypto will be sent instantly to your wallet. High-speed processing ensures you never miss a market opportunity.",
    date: "Step - 04",
    position: "right",
  },
];

const Roadmap = () => {
  return (
    <section className="py-24 bg-[#010d36] text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-24 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <span className="inline-block text-primary font-bold rounded-full text-sm uppercase tracking-[0.3em]">
              Process Flow
            </span>

            <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight tracking-tighter text-white mt-3">
              How It Works
            </h2>

            <div className="flex items-center justify-center gap-4 mt-6"></div>
          </motion.div>
        </div>

        <div className="relative">
          {/* Vertical Middle Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/30 z-0"></div>

          {/* Timeline Items */}
          <div className="space-y-12 relative z-10">
            {roadmapData.map((item, index) => (
              <div key={index} className="flex items-center w-full">
                {/* Left Side (Desktop Only) */}
                <div className="hidden lg:flex w-1/2 justify-end pr-12">
                  {item.position === "left" && <TimelineCard item={item} />}
                  {item.position === "right" && (
                    <span className="text-primary font-bold text-lg mb-1 mr-4">
                      {item.date}
                    </span>
                  )}
                </div>

                {/* Middle Circle Dot */}
                <div className="w-6 h-6 rounded-full bg-white border-4 border-primary shadow-[0_0_15px_rgba(254,171,37,0.8)] z-20"></div>

                {/* Right Side */}
                <div className="w-full lg:w-1/2 pl-12">
                  {item.position === "right" && <TimelineCard item={item} />}
                  {item.position === "left" && (
                    <div className="flex flex-col">
                      <span className="text-primary font-bold text-lg mb-1">
                        {item.date}
                      </span>
                    </div>
                  )}
                  {/* মোবাইল ভিউতে কার্ড দেখানোর জন্য */}
                  <div className="lg:hidden mt-2">
                    {item.position === "left" && <TimelineCard item={item} />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// টাইমলাইন কার্ড কম্পোনেন্ট
const TimelineCard = ({ item }) => (
  <motion.div
    initial={{ opacity: 0, x: item.position === "left" ? -50 : 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md max-w-md relative group hover:border-primary/50 transition-all"
  >
    {/* কানেক্টিং লাইন */}
    <div
      className={`absolute top-1/2 ${
        item.position === "left" ? "-right-12" : "-left-12"
      } hidden lg:block w-12 h-1 bg-primary`}
    ></div>

    <h3 className="text-xl font-black text-white mb-3 tracking-widest uppercase">
      {item.title}
    </h3>
    <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>

    {/* মোবাইল এবং ডান পাশের জন্য ডেট/স্টেপ ডিসপ্লে */}
    <span className={`block mt-4 text-primary font-bold lg:hidden`}>
      {item.date}
    </span>
    {item.position === "right" && (
      <span className="hidden lg:block mt-4 text-primary font-bold">
        {item.date}
      </span>
    )}
  </motion.div>
);

export default Roadmap;
