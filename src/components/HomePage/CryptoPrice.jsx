import React from "react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  TrendingUp,
  TrendingDown,
  CircleDollarSign,
  ArrowUpRight,
  RefreshCw,
  Zap,
} from "lucide-react";

const CryptoPrice = () => {
  const BDT_RATE = 122.5; // ১ ডলার = ১২২.৫০ টাকা

  // TanStack Query ব্যবহার করে ডাটা ফেচিং
  const {
    data: prices = {},
    isLoading,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["live-crypto-prices"],
    queryFn: async () => {
      const { data } = await axios.get(
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,tether,solana,binancecoin&vs_currencies=usd&include_24hr_change=true",
      );
      return data;
    },
    refetchInterval: 30000, // প্রতি ৩০ সেকেন্ড পর পর অটো রিফ্রেশ
  });

  const cryptoList = [
    {
      id: "bitcoin",
      name: "Bitcoin",
      symbol: "BTC",
      logo: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
    },
    {
      id: "ethereum",
      name: "Ethereum",
      symbol: "ETH",
      logo: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
    },
    {
      id: "solana",
      name: "Solana",
      symbol: "SOL",
      logo: "https://cryptologos.cc/logos/solana-sol-logo.png",
    },
  ];

  return (
    <section className="py-24 bg-[#050811] text-white relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-[0.4em] mb-4">
              <Zap size={14} fill="currentColor" /> Real-time Market
            </span>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">
              Crypto{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">
                Indices
              </span>
            </h2>
          </motion.div>

          <button
            onClick={() => refetch()}
            className="flex items-center gap-2 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-black transition-all group"
          >
            <RefreshCw
              size={16}
              className={`${isFetching ? "animate-spin" : ""}`}
            />
            {isFetching ? "Updating..." : "Refresh Rates"}
          </button>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cryptoList.map((coin, index) => {
            const data = prices[coin.id] || { usd: 0, usd_24h_change: 0 };
            const isPositive = data.usd_24h_change >= 0;

            return (
              <motion.div
                key={coin.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group p-[1px] rounded-[35px] overflow-hidden transition-all hover:scale-[1.02]"
              >
                {/* Border Gradient Animation */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-primary/20 opacity-50 group-hover:opacity-100 transition-opacity"></div>

                <div className="relative bg-[#0a0f1d]/80 backdrop-blur-3xl p-8 rounded-[34px] h-full border border-white/5">
                  <div className="flex justify-between items-start mb-10">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-white/5 p-3 flex items-center justify-center border border-white/10 group-hover:border-primary/50 transition-colors">
                        <img
                          src={coin.logo}
                          alt={coin.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="font-black text-xl">{coin.symbol}</h3>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                          {coin.name}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-black ${isPositive ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}`}
                    >
                      {isPositive ? (
                        <TrendingUp size={12} />
                      ) : (
                        <TrendingDown size={12} />
                      )}
                      {Math.abs(data.usd_24h_change).toFixed(2)}%
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] text-gray-500 font-black uppercase mb-1 tracking-widest">
                        Global Price (USD)
                      </p>
                      <h4 className="text-4xl font-black tracking-tighter">
                        ${isLoading ? "---" : data.usd.toLocaleString()}
                      </h4>
                    </div>

                    <div className="pt-6 border-t border-white/5 flex items-end justify-between">
                      <div>
                        <p className="text-[10px] text-primary font-black uppercase mb-1 tracking-widest">
                          Exchange Rate (BDT)
                        </p>
                        <h5 className="text-xl font-bold text-white/90">
                          ৳{" "}
                          {isLoading
                            ? "---"
                            : (data.usd * BDT_RATE).toLocaleString()}
                        </h5>
                      </div>
                      <div className="p-2 bg-primary/10 rounded-lg text-primary opacity-0 group-hover:opacity-100 transition-all">
                        <ArrowUpRight size={20} />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Floating Indicator */}
        <motion.p
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-center mt-12 text-[10px] font-bold text-gray-600 uppercase tracking-[0.5em]"
        >
          ● Live Data Stream Active
        </motion.p>
      </div>
    </section>
  );
};

export default CryptoPrice;
