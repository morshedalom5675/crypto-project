import React from "react";
import useAuth from "../../../Hook/useAuth";
import Swal from "sweetalert2";
import { LogOut } from "lucide-react"; // আইকনটি ইমপোর্ট করে নিন

const Logout = ({ setMobileMenuOpen, isDropdown }) => {
  const { logout } = useAuth();

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out of your current session!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#00d3f3",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, Sign Out!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await logout();

          if (setMobileMenuOpen) {
            setMobileMenuOpen(false);
          }

          Swal.fire({
            title: "Signed Out!",
            text: "You have been successfully logged out.",
            icon: "success",
            timer: 1500,
            showConfirmButton: false,
          });
        } catch (error) {
          Swal.fire({
            title: "Error!",
            text: "Something went wrong.",
            icon: "error",
          });
        }
      }
    });
  };

  
  const buttonStyles = isDropdown
    ? "flex items-center gap-3 px-4 py-2.5 text-red-400 hover:bg-red-500/10 w-full transition-all text-sm font-semibold text-left"
    : "btn btn-outline border-red-500/50 text-red-500 w-full h-12 rounded-xl font-bold hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2";

  return (
    <button onClick={handleLogout} className={buttonStyles}>
      <LogOut size={18} /> Logout
    </button>
  );
};

export default Logout;
