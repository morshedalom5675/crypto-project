import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import Swal from "sweetalert2"; // SweetAlert2 ইম্পোর্ট করা হলো
import { Check, X, Eye, Clock, ShieldCheck, ListFilter } from "lucide-react";

const SellerRequests = () => {
  const [activeTab, setActiveTab] = useState("pending");
  const queryClient = useQueryClient();

  const { data: requests = [], isLoading } = useQuery({
    queryKey: ["admin-seller-requests"],
    queryFn: async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_backend_URL}/admin/seller-requests`,
      );
      return res.data;
    },
  });

  // --- মডার্ন কনফার্মেশন ফাংশনগুলো ---

  // ১. এপ্রুভ করার আগে কনফার্মেশন
  const handleApprove = (id, name) => {
    Swal.fire({
      title: "Are you sure?",
      text: `Do you want to approve ${name} as a merchant?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#FEAB25", // আপনার প্রাইমারি কালার
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Approve!",
      background: "#020b24", // ডার্ক থিম ম্যাচিং
      color: "#fff",
    }).then((result) => {
      if (result.isConfirmed) {
        approveMutation.mutate(id);
      }
    });
  };

  // ২. রিজেক্ট বা রিমুভ করার আগে কনফার্মেশন
  const handleReject = (id, actionType) => {
    Swal.fire({
      title: "Warning!",
      text: `Are you sure you want to ${actionType} this merchant?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#3085d6",
      confirmButtonText: `Yes, ${actionType}!`,
      background: "#020b24",
      color: "#fff",
    }).then((result) => {
      if (result.isConfirmed) {
        rejectMutation.mutate(id);
      }
    });
  };

  const approveMutation = useMutation({
    mutationFn: async (id) => {
      const res = await axios.patch(
        `${import.meta.env.VITE_backend_URL}/admin/approve-seller/${id}`,
      );
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["admin-seller-requests"]);
      Swal.fire({
        title: "Approved!",
        text: "Merchant access has been granted.",
        icon: "success",
        background: "#020b24",
        color: "#fff",
        confirmButtonColor: "#FEAB25",
      });
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async (id) => {
      const res = await axios.delete(
        `${import.meta.env.VITE_backend_URL}/admin/reject-seller/${id}`,
      );
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["admin-seller-requests"]);
      Swal.fire({
        title: "Deleted!",
        text: "The request has been removed.",
        icon: "success",
        background: "#020b24",
        color: "#fff",
      });
    },
  });

  const filteredRequests = requests.filter((req) => req.status === activeTab);

  if (isLoading)
    return (
      <div className="flex justify-center py-20">
        <span className="loading loading-spinner text-primary"></span>
      </div>
    );

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-3xl font-black text-white uppercase tracking-tighter">
          Merchant <span className="text-primary">Requests</span>
        </h2>

        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
          <button
            onClick={() => setActiveTab("pending")}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-black transition-all ${activeTab === "pending" ? "bg-primary text-black" : "text-gray-400"}`}
          >
            <Clock size={14} /> PENDING
          </button>
          <button
            onClick={() => setActiveTab("approved")}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-black transition-all ${activeTab === "approved" ? "bg-green-500 text-black" : "text-gray-400"}`}
          >
            <ShieldCheck size={14} /> APPROVED
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredRequests.map((req) => (
          <div
            key={req._id}
            className="bg-[#020b24] border border-white/5 p-6 rounded-[35px] flex flex-col lg:flex-row justify-between items-center gap-8 group"
          >
            <div className="space-y-3 w-full lg:w-1/3">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {req.name}
                </h3>
                <span
                  className={`text-[9px] px-3 py-1 rounded-full font-black uppercase tracking-widest ${activeTab === "pending" ? "bg-yellow-500/10 text-yellow-500" : "bg-green-500/10 text-green-500"}`}
                >
                  {req.status}
                </span>
              </div>
              <p className="text-sm text-gray-400 font-mono">{req.email}</p>
              <p className="text-md text-primary font-black tracking-wider">
                {req.phone}
              </p>
            </div>

            <div className="flex gap-4 p-4 bg-black/20 rounded-3xl border border-white/5">
              {["nid", "passport", "cheque"].map((type) => (
                <div key={type} className="text-center">
                  <a
                    href={req.documents?.[type]}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden border border-white/10 hover:border-primary transition-all">
                      <img
                        src={req.documents?.[type]}
                        alt={type}
                        className="w-full h-full object-cover opacity-50 hover:opacity-100"
                      />
                    </div>
                  </a>
                  <span className="text-[9px] font-black text-gray-500 mt-2 block uppercase">
                    {type}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex lg:flex-col gap-3 w-full lg:w-auto">
              {activeTab === "pending" ? (
                <>
                  <button
                    onClick={() => handleApprove(req._id, req.name)}
                    className="flex-1 lg:flex-none p-4 bg-primary text-black rounded-2xl font-black hover:scale-105 transition-all flex items-center justify-center gap-2"
                  >
                    <Check size={20} /> APPROVE
                  </button>
                  <button
                    onClick={() => handleReject(req._id, "reject")}
                    className="flex-1 lg:flex-none flex items-center justify-center gap-4 p-4 bg-red-500/10 text-red-500 border border-red-500/20 rounded-2xl hover:bg-red-500 hover:text-white transition-all"
                  >
                    <X size={20} />REJECT
                    
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleReject(req._id, "remove")}
                  className="flex items-center gap-2 px-6 py-3 bg-red-500/10 text-red-500 border border-red-500/10 rounded-2xl font-bold text-xs hover:bg-red-500 hover:text-white transition-all"
                >
                  <X size={14} /> REMOVE SELLER
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SellerRequests;
