import React from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";

const ContactSupport = () => {
  // নাম্বারগুলো এখানে সেট করুন
  const WHATSAPP_NUMBER = "880 1865-467486";
  const PHONE_NUMBER = "+880 1865-467486";

  // লিঙ্ক ক্লিন করার লজিক
  const cleanWhatsappNumber = WHATSAPP_NUMBER.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWhatsappNumber}`;
  const cleanPhoneLink = PHONE_NUMBER.replace(/\s+/g, "");

  return (
    <section className="py-24 bg-[#010d36] text-white text-center border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header Area */}
        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold tracking-[0.3em] uppercase text-sm block mb-4"
          >
            Customer Support
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-5xl font-black uppercase tracking-tighter text-white"
          >
            Still Have Questions? <br /> Talk To Us.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 mt-6 text-sm md:text-lg max-w-xl mx-auto leading-relaxed"
          >
            Our expert team is available 24/7 to assist you with any inquiries
            regarding your trades or account security.
          </motion.p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          {/* WhatsApp Button */}
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto flex items-center justify-center gap-4 bg-[#25D366] hover:bg-[#1ebd57] text-white px-8 py-4 rounded-2xl shadow-[0_15px_30px_rgba(37,211,102,0.2)] transition-all duration-300 group"
          >
            <div className="bg-white/20 p-1 rounded-xl">
              <img
                src="/logos/whatsapp.svg"
                alt="WhatsApp"
                className="w-12 h-12"
              />
            </div>
            <div className="text-left">
              <span className="block text-[10px] uppercase font-bold tracking-widest opacity-80">
                Message on
              </span>
              <span className="text-xl font-black uppercase tracking-tight">
                WhatsApp
              </span>
            </div>
          </motion.a>

          {/* Phone Button - এখানে এখন নাম্বার দেখাবে */}
          <motion.a
            href={`tel:${cleanPhoneLink}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto flex items-center justify-center gap-4 bg-[#007AFF] hover:bg-[#0062cc] text-white px-10 py-4 rounded-2xl shadow-[0_15px_30px_rgba(0,122,255,0.2)] transition-all duration-300 group"
          >
            <div className="bg-white/20 p-3 rounded-xl">
              <Phone size={30} fill="white" className="text-white" />
            </div>
            <div className="text-left">
              <span className="block text-[10px] uppercase font-bold tracking-widest opacity-80">
                Call us now
              </span>
              <span className="text-xl font-black uppercase tracking-tight">
                {PHONE_NUMBER}
              </span>
            </div>
          </motion.a>
        </div>

        {/* Online Status */}
        <div className="mt-12 flex justify-center items-center gap-3">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.4em]">
            Support Team Online Now
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSupport;
