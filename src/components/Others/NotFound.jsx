import React from "react";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Search } from "lucide-react";
import { useNavigate } from "react-router";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#010d36] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Animated Glows */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"
      />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 text-center space-y-8">
        {/* Animated 404 Text */}
        <div className="relative">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[150px] md:text-[200px] font-black text-white/5 leading-none select-none"
          >
            404
          </motion.h1>
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
              Lost in <span className="text-primary italic">Space?</span>
            </h2>
          </motion.div>
        </div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-md mx-auto space-y-4"
        >
          <p className="text-gray-400 text-lg">
            Oops! The page you're looking for has drifted into deep space. Let's
            get you back to safety.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
        >
          <button
            onClick={() => navigate(-1)}
            className="btn btn-outline border-white/10 hover:bg-white/5 text-white px-8 h-14 rounded-2xl flex items-center gap-2 transition-all w-full sm:w-auto"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>

          <button
            onClick={() => navigate("/")}
            className="btn btn-primary bg-primary hover:bg-primary/90 text-slate-900 border-none px-8 h-14 rounded-2xl flex items-center gap-2 shadow-lg shadow-primary/20 transition-all w-full sm:w-auto font-bold"
          >
            <Home size={18} />
            Back to Home
          </button>
        </motion.div>

        {/* Decorative Element: Floating Coin or Icon */}
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="mt-16 flex justify-center opacity-20"
        >
          <Search size={80} className="text-primary" />
        </motion.div>
      </div>

      {/* Footer style text */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <p className="text-gray-600 text-xs uppercase tracking-[0.2em]">
          ZenithX Security Protocol Error: 0x404
        </p>
      </div>
    </div>
  );
};

export default NotFound;
