"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/store/auth-store";
import { authService } from "@/services";

/**
 * Auth Cookie Sync Component
 * Syncs authentication state from cookies on app load
 * Should be included in root layout
 */
export function AuthCookieSync() {
  const { setUser, setLoading, user } = useAuthStore();

  useEffect(() => {
    async function syncAuth() {
      // Only sync if we don't already have a user
      if (!user) {
        setLoading(true);
        try {
          const currentUser = await authService.getCurrentUser();
          setUser(currentUser);
        } catch (error) {
          // No valid session, that's okay
          setUser(null);
        } finally {
          setLoading(false);
        }
      }
    }

    syncAuth();
  }, []); // Only run once on mount

  return null; // This component doesn't render anything
}
