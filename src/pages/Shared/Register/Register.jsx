import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import {
  Mail,
  Lock,
  User,
  Phone,
  Image as ImageIcon,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import Social from "../Social/Social";
import useAuth from "../../../Hook/useAuth";
import toast from "react-hot-toast";
import { imageUpload } from "../../../utils/utils";
import axios from "axios";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const { createUser, updateUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state || "/";

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const { email, password, image, name, phone } = data;
    const imageFile = image[0];
    setUploading(true);

    try {
      // ১. প্রথমে ইমেজ আপলোড করে URL
      const imageURL = await imageUpload(imageFile);

      // ২. ইউজার তৈরি
      const res = await createUser(email, password);

      // ৩. প্রোফাইল আপডেট
      await updateUser(name, imageURL);

      const userInfo = {
        name: name,
        email: email,
        phone: phone,
        userPhoto: imageURL,
        balance:Number(0),
        role: "User",
        createdAt: new Date(),
      };

      // back-end a user information save
      const response = await axios.post(
        `${import.meta.env.VITE_backend_URL}/users`,
        userInfo,
      );
      if (response.data.insertedId) {
        toast.success("Account created and saved to database!");
      } else {
        toast.success('Welcome Back!')
      }

      // ৪. সফল হলে মেসেজ এবং নেভিগেট
      

      // এখানে navigate করার সময় replace: true
      navigate(from, { replace: true });
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setUploading(false);
    }
  };

  // Image preview handler
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-screen bg-[#010d36] flex flex-col justify-start lg:justify-center items-center p-4 lg:p-8 pt-[120px] lg:pt-24 relative overflow-hidden text-slate-200">
      {/* Background Glows */}
      <div className="absolute top-[-5%] right-[-5%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* --- Left Side --- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="hidden lg:flex flex-col items-center justify-center text-center"
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src="/hero-coins.png"
              alt="ZenithX Coins"
              className="w-[400px] drop-shadow-[0_0_80px_rgba(254,171,37,0.15)]"
            />
          </motion.div>
          <div className="mt-8">
            <h2 className="text-4xl font-bold text-white tracking-tight">
              Create your{" "}
              <span className="text-primary italic font-black">Account</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-sm mx-auto leading-relaxed">
              Join thousands of traders and start your crypto journey with
              ZenithX today.
            </p>
          </div>
        </motion.div>

        {/* --- Right Side: Register Form --- */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-[500px] mx-auto"
        >
          <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-8 rounded-3xl shadow-2xl">
            <div className="mb-6 text-left">
              <h1 className="text-2xl font-bold text-white tracking-tight">
                Register
              </h1>
              <p className="text-gray-400 text-sm mt-1">
                Please fill in the details to create your account.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-300 ml-1">
                    Full Name
                  </label>
                  <div className="relative group">
                    <User
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors"
                      size={16}
                    />
                    <input
                      {...register("name", {
                        required: "Name is required",
                      })}
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:border-primary transition-all text-sm h-12"
                    />
                  </div>
                  {errors.name && (
                    <p className="text-red-400 text-[10px] ml-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-300 ml-1">
                    Phone Number
                  </label>
                  <div className="relative group">
                    <Phone
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors"
                      size={16}
                    />
                    <input
                      {...register("phone", {
                        required: "Phone is required",
                        pattern: {
                          value: /^01\d{9}$/,
                          message:
                            "Phone must start with 01 and have 11 digits",
                        },
                      })}
                      type="tel"
                      placeholder="01XXXXXXXXX"
                      className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:border-primary transition-all text-sm h-12"
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-red-400 text-[10px] ml-1">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-300 ml-1">
                  Email Address
                </label>
                <div className="relative group">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors"
                    size={16}
                  />
                  <input
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    type="email"
                    placeholder="example@mail.com"
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:border-primary transition-all text-sm h-12"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-400 text-[10px] ml-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-300 ml-1">
                  Password
                </label>
                <div className="relative group">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors"
                    size={16}
                  />
                  <input
                    {...register("password", {
                      required: "Password is required",
                      pattern: {
                        value:
                          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/,
                        message:
                          "Password must include uppercase, lowercase, number & special character",
                      },
                      minLength: {
                        value: 6,
                        message: "Minimum 6 characters required",
                      },
                    })}
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 pl-11 pr-11 focus:outline-none focus:border-primary transition-all text-sm h-12 text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-400 text-[10px] ml-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Profile Image */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-300 ml-1">
                  Profile Image
                </label>
                <div className="relative group">
                  <ImageIcon
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors"
                    size={16}
                  />
                  <input
                    {...register("image", {
                      required: "Image is required",
                    })}
                    type="file"
                    onChange={handleImageChange}
                    className="file-input file-input-bordered w-full bg-white/[0.05] border-white/10 rounded-xl pl-11 text-xs h-12 text-gray-400 focus:outline-none"
                  />
                </div>
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-16 h-16 rounded-full mt-2 object-cover"
                  />
                )}
                {errors.image && (
                  <p className="text-red-400 text-[10px] ml-1">
                    {errors.image.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                whileTap={{ scale: 0.98 }}
                disabled={uploading}
                className="btn btn-primary w-full border-none bg-primary hover:bg-primary/90 text-slate-900 font-bold rounded-xl h-12 shadow-lg shadow-primary/10 flex items-center justify-center gap-2 group"
              >
                {uploading ? (
                  <div className="flex items-center gap-2">
                    <span className="loading loading-spinner loading-sm"></span>
                    <span>Creating Account...</span>
                  </div>
                ) : (
                  <>
                    Register Now
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </>
                )}
              </motion.button>

              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/5"></div>
                </div>
                <div className="relative flex justify-center text-xs text-gray-500 font-medium italic">
                  <span className="bg-[#01103d] px-4">or continue with</span>
                </div>
              </div>

              <Social />
            </form>

            <p className="text-center mt-6 text-gray-400 text-sm">
              Already have an account?{" "}
              <Link
                to="/login"
                state={location.state}
                className="text-white font-bold ml-1.5 hover:text-primary transition-colors"
              >
                Login
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
