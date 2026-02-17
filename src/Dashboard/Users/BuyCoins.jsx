import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle, Info, Image as ImageIcon } from "lucide-react";
import toast from "react-hot-toast";
import axios from "axios";
import useAuth from "../../Hook/useAuth";
import { imageUpload } from "../../utils/utils";

const BuyCoins = () => {
  const { user } = useAuth();
  const [selectedSeller, setSelectedSeller] = useState(null);
  const [loading, setLoading] = useState(false);

  const { data: sellers = [], isLoading: isSellersLoading } = useQuery({
    queryKey: ["sellers"],
    queryFn: async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_backend_URL}/sellers/approved`,
      );
      return res.data;
    },
  });

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const amountInDollar = watch("amount", 0);
  const totalInBDT = amountInDollar * 130;

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const screenshotFile = data.screenshot[0];
      const screenshotURL = await imageUpload(screenshotFile);

      const paymentData = {
        email: user?.email,
        name: user?.displayName,
        amount: parseFloat(data.amount),
        bdtAmount: totalInBDT,
        sellerPhone: selectedSeller.phone,
        paymentMethod: data.method,
        senderNumber: data.senderNumber,
        transactionId: data.trxId.toUpperCase(),
        screenshot: screenshotURL,
        status: "pending",
        createdAt: new Date().toISOString(),
      };

      const res = await axios.post(
        `${import.meta.env.VITE_backend_URL}/payments`,
        paymentData,
      );

      if (res.data.insertedId) {
        toast.success("Submitted! Please wait for approval.");
        reset();
        setSelectedSeller(null);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Process failed.");
    } finally {
      setLoading(false);
    }
  };

  if (isSellersLoading)
    return (
      <div className="flex justify-center py-20">
        <span className="loading loading-bars text-primary"></span>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10 px-4">
      {/* Step 1: Seller Selection (Same as before) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {sellers.map((seller) => (
          <div
            key={seller._id}
            onClick={() => setSelectedSeller(seller)}
            className={`cursor-pointer p-5 rounded-3xl border transition-all ${selectedSeller?._id === seller._id ? "border-primary bg-primary/10" : "border-white/10 bg-white/5"}`}
          >
            <div className="flex items-center gap-2 mb-2 font-bold text-white">
              {seller.name}{" "}
              {seller.isVerified && (
                <CheckCircle size={14} className="text-blue-400" />
              )}
            </div>
            <div className="flex flex-wrap gap-1">
              {seller.methods?.map((m) => (
                <span
                  key={m}
                  className="text-[10px] bg-black/40 px-2 py-0.5 rounded border border-white/5"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Step 2: Payment Form with Validation Messages */}
      {selectedSeller && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-[#020b24] border border-white/10 p-6 md:p-10 rounded-[40px] space-y-6 shadow-2xl"
        >
          <div className="bg-primary/5 p-4 rounded-2xl flex gap-4 items-center border border-primary/20">
            <Info className="text-primary shrink-0" size={20} />
            <p className="text-xs text-gray-300">
              Send money to{" "}
              <span className="text-primary font-bold">
                {selectedSeller.phone}
              </span>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Amount Field */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-2">
                Amount (USD)
              </label>
              <input
                {...register("amount", {
                  required: "Amount is required",
                  min: { value: 10, message: "Minimum buy is $10" },
                })}
                type="number"
                className={`w-full bg-white/5 border ${errors.amount ? "border-red-500" : "border-white/10"} rounded-2xl px-5 py-4 outline-none text-white`}
              />
              {errors.amount && (
                <span className="text-red-500 text-[11px] ml-2 font-medium">
                  {errors.amount.message}
                </span>
              )}
              <p className="text-[11px] text-primary italic ml-2">
                Total: {totalInBDT} BDT
              </p>
            </div>

            {/* Method Field */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-2">
                Method
              </label>
              <select
                {...register("method", { required: "Please select a method" })}
                className={`w-full bg-[#020b24] border ${errors.method ? "border-red-500" : "border-white/10"} rounded-2xl px-5 py-4 outline-none text-white`}
              >
                <option value="">Select Method</option>
                {selectedSeller.methods?.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
              {errors.method && (
                <span className="text-red-500 text-[11px] ml-2 font-medium">
                  {errors.method.message}
                </span>
              )}
            </div>

            {/* Sender Number Field */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-2">
                Your Number
              </label>
              <input
                {...register("senderNumber", {
                  required: "Sender number is required",
                  pattern: {
                    value: /^01\d{9}$/,
                    message: "Enter a valid 11-digit number",
                  },
                })}
                placeholder="01XXXXXXXXX"
                className={`w-full bg-white/5 border ${errors.senderNumber ? "border-red-500" : "border-white/10"} rounded-2xl px-5 py-4 outline-none text-white`}
              />
              {errors.senderNumber && (
                <span className="text-red-500 text-[11px] ml-2 font-medium">
                  {errors.senderNumber.message}
                </span>
              )}
            </div>

            {/* Transaction ID Field */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-2">
                Transaction ID
              </label>
              <input
                {...register("trxId", {
                  required: "TrxID is required",
                  minLength: { value: 6, message: "TrxID is too short" },
                })}
                className={`w-full bg-white/5 border ${errors.trxId ? "border-red-500" : "border-white/10"} rounded-2xl px-5 py-4 outline-none text-white uppercase`}
              />
              {errors.trxId && (
                <span className="text-red-500 text-[11px] ml-2 font-medium">
                  {errors.trxId.message}
                </span>
              )}
            </div>

            {/* Screenshot Field */}
            <div className="md:col-span-2 flex flex-col gap-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-2">
                Payment Screenshot
              </label>
              <input
                {...register("screenshot", {
                  required: "Screenshot is required",
                })}
                type="file"
                accept="image/*"
                className={`w-full bg-white/5 border ${errors.screenshot ? "border-red-500" : "border-white/10"} rounded-2xl px-5 py-4 text-xs file:bg-primary file:border-0 file:rounded-lg file:px-3 file:py-1 file:font-bold`}
              />
              {errors.screenshot && (
                <span className="text-red-500 text-[11px] ml-2 font-medium">
                  {errors.screenshot.message}
                </span>
              )}
            </div>
          </div>

          <button
            disabled={loading}
            className="w-full py-5 bg-primary text-black font-black uppercase rounded-2xl shadow-xl shadow-primary/10 disabled:opacity-50"
          >
            {loading ? "Processing..." : "Confirm Purchase"}
          </button>
        </form>
      )}
    </div>
  );
};

export default BuyCoins;
