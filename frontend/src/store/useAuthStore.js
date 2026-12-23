import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

export const useAuthStore = create((set) => ({
  authUser: null,
  isSigninUp: false,
  isLoggingIn: false,
  isCheckingAuth: true,
  isLoggingOut: false,

  checkAuth: async () => {
    set({ isCheckingAuth: true });

    try {
      const res = await axiosInstance.get("/user/getMe");
      const user = res.data?.data ?? res.data?.user ?? null;
      set({ authUser: user });
    } catch (error) {
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signUp: async (data) => {
    set({ isSigninUp: true });
    try {
      const res = await axiosInstance.post("/user/register", data);
      const user =
        res.data?.data?.user ?? res.data?.data ?? res.data?.user ?? null;
      set({ authUser: user });
      toast.success(res.data?.message || "Account created");
    } catch (error) {
      console.error("error signin up", error);
      toast.error(error?.response?.data?.message || "error signin up");
    } finally {
      set({ isSigninUp: false });
    }
  },

  login: async (data) => {
    set({ isLoggingIn: true });

    try {
      const res = await axiosInstance.post("/user/login", data);
      const user =
        res.data?.data?.user ?? res.data?.data ?? res.data?.user ?? null;
      set({ authUser: user });
      toast.success(res.data?.message || "Logged in");
    } catch (error) {
      console.log("Error logging in", error);
      toast.error(error?.response?.data?.message || "Error logging in");
    } finally {
      set({ isLoggingIn: false });
    }
  },

  logout: async () => {
    set({ isLoggingOut: true });
    try {
      await axiosInstance.post("/user/logout");
      toast.success("logout successfully");
    } catch (error) {
      toast.error("Error logging out");
    } finally {
      set({ authUser: null, isLoggingOut: false });
    }
  },
}));
