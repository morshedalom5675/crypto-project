import React, { useState } from "react";
import {
  ShieldCheck,
  FileText,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  HelpCircle,
  Briefcase,
} from "lucide-react";
import SellerForm from "./SellerForm";

const BecomeSeller = () => {
  
  const [isOpen, setIsOpen] = useState(false);

  // Seller Rules & Conditions
  const rules = [
    {
      title: "Security Deposit",
      desc: "A mandatory security deposit of 1,50,000 BDT is required. This ensures trust and safety within our peer-to-peer network.",
      icon: <ShieldCheck className="text-yellow-500" />,
    },
    {
      title: "Identity Verification",
      desc: "Sellers must provide high-quality photos of their NID, Passport, and a Blank Bank Cheque for manual verification.",
      icon: <FileText className="text-blue-500" />,
    },
    {
      title: "Fixed Trading Rate",
      desc: "All transactions must follow the platform's fixed rate ($1 = 130 BDT). Fraudulent activities will lead to a permanent ban.",
      icon: <AlertTriangle className="text-red-500" />,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 animate-in fade-in duration-700">
      {/* Header Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-xs font-bold uppercase mb-4 tracking-widest border border-primary/20">
          <Briefcase size={14} /> Merchant Program
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter">
          Become a <span className="text-primary">Verified Seller</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Join the AxCrypto network as a verified merchant. Read our operational
          guidelines carefully before proceeding with your application.
        </p>
      </div>

      {/* Core Requirements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {rules.map((rule, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 p-8 rounded-[32px] hover:bg-white/[0.08] transition-all group hover:-translate-y-1"
          >
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              {rule.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{rule.title}</h3>
            <p className="text-sm text-gray-400 leading-relaxed">{rule.desc}</p>
          </div>
        ))}
      </div>

      {/* Terms & Operational Policy Box */}
      <div className="bg-gradient-to-br from-primary/10 to-transparent border border-white/10 rounded-[40px] p-8 md:p-12 mb-10">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <HelpCircle className="text-primary" /> Guidelines & Agreement
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-300 text-sm leading-relaxed">
          <div className="space-y-4">
            <p className="flex items-start gap-3">
              <CheckCircle className="text-primary shrink-0 mt-1" size={16} />
              <span>
                You must provide a valid WhatsApp number for real-time
                communication.
              </span>
            </p>
            <p className="flex items-start gap-3">
              <CheckCircle className="text-primary shrink-0 mt-1" size={16} />
              <span>
                Security deposits are refundable after 3 months of account
                closure.
              </span>
            </p>
          </div>
          <div className="space-y-4">
            <p className="flex items-start gap-3">
              <CheckCircle className="text-primary shrink-0 mt-1" size={16} />
              <span>
                Sellers must maintain a minimum response time of 30 minutes.
              </span>
            </p>
            <p className="flex items-start gap-3">
              <CheckCircle className="text-primary shrink-0 mt-1" size={16} />
              <span>
                Direct Support: <strong>01865467486</strong>
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Action Button to Open Modal */}
      <div className="text-center">
        <button
          onClick={() => setIsOpen(true)} 
          className="group relative inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary/20"
        >
          I AGREE & WANT TO APPLY
          <ArrowRight className="group-hover:translate-x-2 transition-transform" />
        </button>
      </div>

      {/* Seller Form Modal Call */}
      <SellerForm isOpen={isOpen} closeModal={() => setIsOpen(false)} />
    </div>
  );
};

export default BecomeSeller;
