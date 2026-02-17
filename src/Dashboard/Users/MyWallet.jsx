import React from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "../../Hook/useAuth";
import {
  Wallet,
  ArrowDownCircle,
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const MyWallet = () => {
  const { user } = useAuth();

  // ১. ইউজারের ট্রানজেকশন হিস্টোরি ফেচ করা
  const { data: payments = [], isLoading } = useQuery({
    queryKey: ["my-payments", user?.email],
    queryFn: async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_backend_URL}/my-payments/${user?.email}`,
      );
      return res.data;
    },
    // প্রতি ৫ সেকেন্ড পর পর অটো চেক করবে অ্যাডমিন এপ্রুভ করেছে কি না
    refetchInterval: 5000,
  });

  // ২. ইউজারের প্রোফাইল (ব্যালেন্স) ফেচ করা
  const { data: userData = {} } = useQuery({
    queryKey: ["user-profile", user?.email],
    queryFn: async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_backend_URL}/user/${user?.email}`,
      );
      return res.data;
    },
    // প্রতি ৫ সেকেন্ড পর পর ব্যালেন্স আপডেট চেক করবে
    refetchInterval: 5000,
  });

  if (isLoading)
    return (
      <div className="text-center py-20 text-primary">Loading Wallet...</div>
    );

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-10">
      {/* --- Section 1: Wallet Overview (Cards) --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Balance Card */}
        <div className="bg-gradient-to-br from-primary/20 to-transparent border border-primary/30 p-6 rounded-3xl shadow-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-400 text-sm font-medium">
                Current Balance
              </p>
              <h3 className="text-4xl font-black text-white mt-1">
                ${userData.balance || 0}{" "}
                <span className="text-sm text-primary font-normal">USD</span>
              </h3>
            </div>
            <div className="p-3 bg-primary rounded-2xl">
              <Wallet className="text-black" size={24} />
            </div>
          </div>
        </div>

        {/* Pending Deposit Card */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <p className="text-gray-400 text-sm font-medium">Pending Approvals</p>
          <div className="flex items-center gap-2 mt-1">
            <h3 className="text-2xl font-bold text-white">
              {payments.filter((p) => p.status === "pending").length}
            </h3>
            <Clock size={18} className="text-yellow-500" />
          </div>
        </div>

        {/* Total Deposits Card */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <p className="text-gray-400 text-sm font-medium">Approved Deposits</p>
          <div className="flex items-center gap-2 mt-1">
            <h3 className="text-2xl font-bold text-white">
              {payments.filter((p) => p.status === "approved").length}
            </h3>
            <CheckCircle2 size={18} className="text-green-500" />
          </div>
        </div>
      </div>

      {/* --- Section 2: Transaction History (Table) --- */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <ArrowDownCircle className="text-primary" /> Transaction History
        </h3>

        <div className="bg-white/[0.02] border border-white/10 rounded-3xl overflow-hidden overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-white/5 text-gray-400 text-xs uppercase font-bold">
              <tr>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Seler Ref</th>
                <th className="px-6 py-4">TrxID</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-300 divide-y divide-white/5">
              {payments.map((payment) => (
                <tr
                  key={payment._id}
                  className="hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    {new Date(payment.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-white">
                      ${payment.amount}
                    </span>
                    <p className="text-[10px] text-gray-500">
                      {payment.bdtAmount} BDT
                    </p>
                  </td>
                  <td className="px-6 py-4 text-xs">{payment.sellerPhone}</td>
                  <td className="px-6 py-4 font-mono text-xs uppercase text-primary">
                    {payment.transactionId}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      {payment.status === "pending" && (
                        <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 rounded-full text-[10px] font-bold uppercase flex items-center gap-1">
                          <Clock size={10} /> Pending
                        </span>
                      )}
                      {payment.status === "approved" && (
                        <span className="px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-[10px] font-bold uppercase flex items-center gap-1">
                          <CheckCircle2 size={10} /> Approved
                        </span>
                      )}
                      {payment.status === "rejected" && (
                        <span className="px-3 py-1 bg-red-500/10 text-red-500 rounded-full text-[10px] font-bold uppercase flex items-center gap-1">
                          <XCircle size={10} /> Rejected
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {payments.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyWallet;
