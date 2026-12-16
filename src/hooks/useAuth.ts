import type { User } from "@/types/auth";

export const useAuth = () => {
  const token = localStorage.getItem("token");
  const savedUser = localStorage.getItem("user");

  const user: User | null = savedUser ? JSON.parse(savedUser) : null;

  return {
    guest: !!token,
    user,
  };
};
