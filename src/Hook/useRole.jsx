import React from "react";
import useAuth from "./useAuth";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const useRole = () => {
  const { user } = useAuth();
  const { data: role = "User", isLoading } = useQuery({
    queryKey: ["user-role", user?.email],
    queryFn: async () => {
      const res = await axios(
        `${import.meta.env.VITE_backend_URL}/users/${user?.email}/role`,
      );

      return res.data.role;
    },
  });
  return { role, isLoading };
};

export default useRole;
