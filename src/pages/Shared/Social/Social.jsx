import React from "react";
import useAuth from "../../../Hook/useAuth";
import { useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import axios from "axios";

const Social = () => {
  const { googleLogin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const from = location.state || "/";
  const handleSubmit = async () => {
    try {
      // ১. google login
      const res = await googleLogin();
      const user = res.user;

      const userInfo = {
        name: user.displayName,
        email: user.email,
        phone: user.phoneNumber || "", // যদি থাকে
        userPhoto: user.photoURL,
        balance: Number(0),
        role: "User",
        createdAt: new Date(),
      };

      // ২. back-end এ ইউজার ইনফরমেশন সেভ
      const response = await axios.post(
        `${import.meta.env.VITE_backend_URL}/users`,
        userInfo,
      );

      // ৩. মেসেজ এবং নেভিগেশন
      if (response.data.insertedId) {
        toast.success("Login Successful & Data Saved!");
      } else {
        toast.success("Welcome Back!");
      }

      navigate(from, { replace: true });
    } catch (error) {
      console.error(error);
      // এরর মেসেজ হ্যান্ডলিং
      toast.error(
        error.response?.data?.message || error.message || "Google Login Failed",
      );
    }
  };
  return (
    <div>
      <button
        onClick={handleSubmit}
        type="button"
        className="btn w-full bg-white text-gray-900 hover:bg-gray-100 font-semibold py-3 rounded-xl border-none flex items-center justify-center gap-2 transition-all shadow-md text-sm h-12"
      >
        <img
          src="https://www.svgrepo.com/show/475656/google-color.svg"
          className="w-5 h-5"
          alt="Google"
        />
        Google
      </button>
    </div>
  );
};

export default Social;
