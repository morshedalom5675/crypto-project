import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import {
  Search,
  Trash2,
  ShieldCheck,
  UserCircle,
  Users,
  BadgeCheck,
} from "lucide-react";

const ManageUsers = () => {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");

  // ১. সব ইউজার ডাটা লোড করা
  const { data: users = [], isLoading } = useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_backend_URL}/admin/users`,
      );
      return res.data;
    },
  });

  // ২. ইউজারকে অ্যাডমিন বানানোর মিউটেশন
  const roleMutation = useMutation({
    mutationFn: ({ id, role }) =>
      axios.patch(
        `${import.meta.env.VITE_backend_URL}/admin/users/role/${id}`,
        { role },
      ),
    onSuccess: () => {
      queryClient.invalidateQueries(["admin-users"]);
      toast.success("User promoted to Admin!");
    },
  });

  // ৩. ইউজার ডিলিট করার মিউটেশন
  const deleteMutation = useMutation({
    mutationFn: (id) =>
      axios.delete(`${import.meta.env.VITE_backend_URL}/admin/users/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["admin-users"]);
      toast.success("User deleted!");
    },
  });

  // অ্যাডমিন বানানোর কনফার্মেশন পপ-আপ
  const handleMakeAdmin = (id) => {
    Swal.fire({
      title: "Promote to Admin?",
      text: "This user will get administrative power!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Promote!",
      background: "#020b24",
      color: "#fff",
    }).then((result) => {
      if (result.isConfirmed) {
        roleMutation.mutate({ id, role: "Admin" });
      }
    });
  };

  // ইউজার ডিলিট করার কনফার্মেশন পপ-আপ
  const handleDeleteUser = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "User will be removed permanently!",
      icon: "error",
      showCancelButton: true,
      confirmButtonText: "Delete Now",
      background: "#020b24",
      color: "#fff",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteMutation.mutate(id);
      }
    });
  };

  // সার্চ লজিক (নাম ও ইমেইল দিয়ে ফিল্টার)
  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (isLoading)
    return <div className="text-center py-20 text-primary">Loading...</div>;

  return (
    <div className="p-4 md:p-8 space-y-6 min-h-screen bg-[#020b24]">
      {/* হেডার এবং সার্চ বার */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 rounded-2xl text-primary">
            <Users size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Manage Users</h2>
            <p className="text-gray-400 text-sm">Total: {users.length}</p>
          </div>
        </div>
        <div className="relative w-full md:w-96">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            size={18}
          />
          <input
            type="text"
            placeholder="Search users..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white outline-none focus:border-primary transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* ইউজার টেবিল */}
      <div className="bg-white/[0.03] border border-white/10 rounded-[32px] overflow-x-auto shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white/5 text-gray-400 text-[11px] uppercase tracking-widest font-black">
            <tr>
              <th className="px-8 py-5">User Profile</th>
              <th className="px-8 py-5">Balance</th>
              <th className="px-8 py-5 text-center">Status/Role</th>
              <th className="px-8 py-5 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredUsers.map((user) => (
              <tr
                key={user._id}
                className="hover:bg-white/[0.02] transition-colors group"
              >
                {/* প্রোফাইল ফটো ও ইনফো */}
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 overflow-hidden">
                      {user.userPhoto ? (
                        <img
                          src={user.userPhoto}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <UserCircle className="m-2 text-gray-500" />
                      )}
                    </div>
                    <div className="flex flex-col text-sm">
                      <span className="text-white font-bold">{user.name}</span>
                      <span className="text-xs text-gray-500">
                        {user.email}
                      </span>
                    </div>
                  </div>
                </td>

                {/* ব্যালেন্স প্রদর্শন */}
                <td className="px-8 py-5 text-primary font-black text-lg">
                  ${user.balance || 0}
                </td>

                {/* বর্তমান রোল ব্যাজ */}
                <td className="px-8 py-5 text-center">
                  <span
                    className={`px-4 py-1 rounded-full text-[10px] font-black uppercase ${user.role === "Admin" ? "bg-purple-500/20 text-purple-400 border border-purple-500/30" : "bg-gray-500/20 text-gray-400 border border-gray-500/30"}`}
                  >
                    {user.role || "User"}
                  </span>
                </td>

                {/* ম্যানেজমেন্ট বাটন (সেলার বাটন বাদ দেওয়া হয়েছে) */}
                <td className="px-8 py-5">
                  <div className="flex justify-center gap-3">
                    {user.role !== "Admin" ? (
                      <button
                        onClick={() => handleMakeAdmin(user._id)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-purple-500/10 text-purple-400 rounded-lg hover:bg-purple-500 hover:text-white transition-all text-[11px] font-bold uppercase"
                        title="Add Admin panel"
                      >
                        <ShieldCheck size={14} /> Promote Admin
                      </button>
                    ) : (
                      <span className="text-purple-500 text-[10px] font-black flex items-center gap-1">
                        <BadgeCheck size={14} /> Master
                      </span>
                    )}
                    <button
                      onClick={() => handleDeleteUser(user._id)}
                      className="p-2.5 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                      title="Delete User"
                    >
                      <Trash2 size={18} />
                      
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
