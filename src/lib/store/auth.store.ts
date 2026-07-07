import { User } from "firebase/auth";
import { create } from "zustand";

import { Employee } from "@/types/employee.types";

interface AuthState {
  // Firebase Authentication User
  user: User | null;

  // Firestore User Document
  currentUser: Employee | null;

  loading: boolean;

  setUser: (user: User | null) => void;
  setCurrentUser: (user: Employee | null) => void;
  setLoading: (loading: boolean) => void;

  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  currentUser: null,
  loading: true,

  setUser: (user) => set({ user }),

  setCurrentUser: (currentUser) => set({ currentUser }),

  setLoading: (loading) => set({ loading }),

  clearAuth: () =>
    set({
      user: null,
      currentUser: null,
      loading: false,
    }),
}));
