import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import Swal from "sweetalert2"; // SweetAlert ইমপোর্ট করা হলো
import {
  Check,
  X,
  ExternalLink,
  Clock,
  CheckCircle,
  XCircle,
  Search,
} from "lucide-react";

const ManagePayments = () => {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("pending");
  const [searchTerm, setSearchTerm] = useState("");

  // ১. সব পেমেন্ট ডাটা ফেচ করা
  const { data: allPayments = [], isLoading } = useQuery({
    queryKey: ["admin-payments"],
    queryFn: async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_backend_URL}/admin/payments`,
      );
      return res.data;
    },
  });

  // ২. Approve করার লজিক (Mutation)
  const approveMutation = useMutation({
    mutationFn: (id) =>
      axios.patch(
        `${import.meta.env.VITE_backend_URL}/admin/approve-payment/${id}`,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries(["admin-payments"]);
      toast.success("Payment Approved! Balance added to user.");
    },
    onError: () => toast.error("Something went wrong!"),
  });

  // ৩. Reject করার লজিক (Mutation)
  const rejectMutation = useMutation({
    mutationFn: (id) =>
      axios.patch(
        `${import.meta.env.VITE_backend_URL}/admin/reject-payment/${id}`,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries(["admin-payments"]);
      toast.error("Payment Rejected!");
    },
  });

  // --- কনফার্মেশন ফাংশনগুলো ---
  const handleApprove = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to approve this payment and add balance?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#22c55e",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Approve!",
      background: "#020b24", // আপনার থিমের সাথে মিল রেখে ডার্ক ব্যাকগ্রাউন্ড
      color: "#fff",
    }).then((result) => {
      if (result.isConfirmed) {
        approveMutation.mutate(id);
      }
    });
  };

  const handleReject = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to reject this transaction?",
      icon: "error",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Reject!",
      background: "#020b24",
      color: "#fff",
    }).then((result) => {
      if (result.isConfirmed) {
        rejectMutation.mutate(id);
      }
    });
  };

  // ফিল্টারিং লজিক
  const filteredData = allPayments.filter((p) => {
    const matchesTab = p.status === activeTab;
    const matchesSearch =
      p.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  if (isLoading)
    return (
      <div className="text-center py-20 text-primary">
        Loading Admin Data...
      </div>
    );

  return (
    <div className="p-4 md:p-8 space-y-6 min-h-screen bg-[#020b24]">
      {/* Header & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Payment Management</h2>
          <p className="text-gray-400 text-sm">
            Review and manage user deposit requests
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            size={16}
          />
          <input
            type="text"
            placeholder="Search TrxID or Email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:border-primary outline-none transition-all"
          />
        </div>
      </div>

      {/* Tabs Layout */}
      <div className="flex p-1 bg-white/5 rounded-2xl w-full md:w-max">
        {[
          {
            id: "pending",
            label: "Pending",
            icon: Clock,
            color: "text-yellow-500",
          },
          {
            id: "approved",
            label: "Approved",
            icon: CheckCircle,
            color: "text-green-500",
          },
          {
            id: "rejected",
            label: "Rejected",
            icon: XCircle,
            color: "text-red-500",
          },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === tab.id
                ? "bg-primary text-black shadow-lg"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <tab.icon size={16} /> {tab.label}
          </button>
        ))}
      </div>

      {/* Table Section */}
      <div className="bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden shadow-2xl overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white/5 text-gray-400 text-[10px] uppercase tracking-wider font-black">
            <tr>
              <th className="px-6 py-4">User Details</th>
              <th className="px-6 py-4">Amount (USD/BDT)</th>
              <th className="px-6 py-4">TrxID & Method</th>
              <th className="px-6 py-4">Evidence</th>
              {activeTab === "pending" && (
                <th className="px-6 py-4 text-center">Action</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredData.map((p) => (
              <tr
                key={p._id}
                className="hover:bg-white/[0.01] transition-colors group"
              >
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-white font-bold text-sm">
                      {p.name}
                    </span>
                    <span className="text-[11px] text-gray-500">{p.email}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-primary font-black text-sm">
                      ${p.amount}
                    </span>
                    <span className="text-[10px] text-gray-500">
                      {p.bdtAmount} TK
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-xs text-white font-mono uppercase bg-white/5 px-2 py-1 rounded w-max">
                      {p.transactionId}
                    </span>
                    <span className="text-[10px] text-blue-400 mt-1 uppercase font-bold">
                      {p.paymentMethod}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <a
                    href={p.screenshot}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-[11px] text-gray-400 hover:text-primary transition-colors underline underline-offset-4"
                  >
                    View Screenshot <ExternalLink size={12} />
                  </a>
                </td>
                {activeTab === "pending" && (
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleApprove(p._id)} // এখানে handleApprove ব্যবহার করা হয়েছে
                        className="p-2 bg-green-500/10 text-green-500 rounded-lg hover:bg-green-500 hover:text-white transition-all"
                        title="Approve & Add Balance"
                      >
                        <Check size={18} />
                      </button>
                      <button
                        onClick={() => handleReject(p._id)} // এখানে handleReject ব্যবহার করা হয়েছে
                        className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                        title="Reject Request"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {filteredData.length === 0 && (
          <div className="p-20 text-center space-y-2">
            <p className="text-gray-500 font-medium">
              No {activeTab} payments found.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManagePayments;
