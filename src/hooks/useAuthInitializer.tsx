"use client";

import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";

import { auth } from "@/lib/firebase/firebase.config";
import { getUserData } from "@/lib/getUserData";
import { useAuthStore } from "@/lib/store/auth.store";

export default function AuthInitializer() {
  const setUser = useAuthStore((state) => state.setUser);
  const setLoading = useAuthStore((state) => state.setLoading);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const setCurrentUser = useAuthStore((state) => state.setCurrentUser);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          setUser(firebaseUser);

          const userData = await getUserData(firebaseUser.uid);

          setCurrentUser(userData);
        } else {
          clearAuth();
        }
      } catch (error) {
        console.error("Auth init error:", error);
        clearAuth();
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, [setUser, setCurrentUser, setLoading, clearAuth]);
}
