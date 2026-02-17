import React, { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { useForm } from "react-hook-form";
import { X, Upload, Send, CheckCircle2 } from "lucide-react";
import useAuth from "../../Hook/useAuth";
import toast from "react-hot-toast";
import axios from "axios";
import { imageUpload } from "../../utils/utils";

const SellerForm = ({ isOpen, closeModal }) => {
  const { user } = useAuth();
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const nidFile = watch("nid");
  const passportFile = watch("passport");
  const chequeFile = watch("cheque");
  const isAgreed = watch("agreement");

  const onSubmit = async (data) => {
    try {
      // ১. ইমেজ আপলোড
      const nidURL = await imageUpload(data.nid[0]);
      const passportURL = await imageUpload(data.passport[0]);
      const chequeURL = await imageUpload(data.cheque[0]);

      // ২. আপনার দেওয়া JSON স্ট্রাকচার অনুযায়ী অবজেক্ট তৈরি
      const sellerRequestData = {
        name: data.name, // আপনি JSON-এ 'name' রেখেছেন
        phone: data.phone, // আপনি JSON-এ 'phone' রেখেছেন
        email: user?.email, // আপনি JSON-এ 'email' রেখেছেন
        status: "pending", // শুরুতে পেন্ডিং
        isVerified: false, // অ্যাডমিন ট্রু করে দেবে
        methods: data.methods, // অ্যারে আকারে মেথডস
        depositAgreement: "1,50,000 BDT",
        appliedAt: new Date().toISOString(),
        documents: {
          nid: nidURL,
          passport: passportURL,
          cheque: chequeURL,
        },
      };

      // ৩. ব্যাকএন্ডে হিট
      const res = await axios.post(
        `${import.meta.env.VITE_backend_URL}/seller-requests`,
        sellerRequestData,
      );

      if (res.data.insertedId) {
        toast.success("Application submitted successfully!");
        reset();
        closeModal();
      }
    } catch (err) {
      toast.error("Process failed! Please try again.");
    }
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={closeModal}>
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" />
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Dialog.Panel className="w-full max-w-3xl transform rounded-[40px] bg-[#020b24] border border-white/10 p-8 md:p-12 shadow-2xl transition-all">
              <Dialog.Title className="text-3xl font-black text-white mb-6 uppercase">
                Merchant <span className="text-primary">Application</span>
              </Dialog.Title>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name (Database property matching) */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase ml-2">
                      Full Name / Shop Name
                    </label>
                    <input
                      {...register("name", { required: "Name is required" })}
                      className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-primary text-white"
                      placeholder="Ex: Official Seller 1"
                    />
                  </div>

                  {/* Phone (Database property matching) */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase ml-2">
                      Contact & Payment Number
                    </label>
                    <input
                      {...register("phone", {
                        required: "Phone is required",
                        pattern: {
                          value: /^01\d{9}$/,
                          message: "Invalid Number",
                        },
                      })}
                      className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none focus:border-primary text-white font-mono"
                      placeholder="01XXXXXXXXX"
                    />
                  </div>
                </div>

                {/* Methods (Database property matching) */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-2">
                    Available Methods
                  </label>
                  <div className="flex gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl">
                    {["Bkash", "Nagad", "Rocket"].map((m) => (
                      <label
                        key={m}
                        className="flex items-center gap-2 cursor-pointer text-xs text-white"
                      >
                        <input
                          type="checkbox"
                          value={m}
                          {...register("methods", {
                            required: "Select at least one",
                          })}
                          className="w-4 h-4 accent-primary"
                        />
                        {m}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Documents (Database object matching) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { id: "nid", label: "NID Photo", file: nidFile },
                    { id: "passport", label: "Passport", file: passportFile },
                    { id: "cheque", label: "Blank Cheque", file: chequeFile },
                  ].map((item) => (
                    <div key={item.id}>
                      <label
                        className={`relative border-2 border-dashed p-6 rounded-2xl text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[120px] ${item.file?.length > 0 ? "border-primary bg-primary/5" : "border-white/10 hover:border-primary/50"}`}
                      >
                        {item.file?.length > 0 ? (
                          <CheckCircle2 className="text-primary" size={24} />
                        ) : (
                          <Upload className="text-gray-500" size={20} />
                        )}
                        <span className="text-[10px] text-gray-400 font-bold uppercase mt-2">
                          {item.label}
                        </span>
                        <input
                          type="file"
                          {...register(item.id, { required: true })}
                          className="hidden"
                          accept="image/*"
                        />
                      </label>
                    </div>
                  ))}
                </div>

                {/* Agreement */}
                <div className="bg-primary/5 border border-primary/20 p-6 rounded-3xl">
                  <div className="flex gap-3 items-start">
                    <input
                      id="agreement"
                      type="checkbox"
                      {...register("agreement", { required: true })}
                      className="w-5 h-5 accent-primary mt-0.5"
                    />
                    <label
                      htmlFor="agreement"
                      className="text-xs text-gray-400 italic"
                    >
                      I agree to provide the security deposit and maintain the
                      shop standards.
                    </label>
                  </div>
                </div>

                <button
                  disabled={isSubmitting || !isAgreed}
                  className="w-full py-5 bg-primary text-black font-black rounded-2xl uppercase tracking-widest disabled:bg-gray-700"
                >
                  {isSubmitting ? "Processing..." : "Submit Request"}
                </button>
              </form>
            </Dialog.Panel>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default SellerForm;
