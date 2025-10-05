"use client";

import { useEffect } from "react";
import { AuthService } from "@/src/infrastructure/services/AuthService";
import { useSlackStore } from "@/src/store/slackStore";

const authService = new AuthService();

export function useAuth() {
  const { currentUser, setCurrentUser } = useSlackStore();

  useEffect(() => {
    // Check for existing session
    authService.getCurrentUser().then((user) => {
      if (user) {
        setCurrentUser(user);
      }
    });

    // Subscribe to auth state changes
    const { data: { subscription } } = authService.onAuthStateChange((user) => {
      setCurrentUser(user);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [setCurrentUser]);

  const signUp = async (email: string, password: string, displayName: string) => {
    const user = await authService.signUp(email, password, displayName);
    setCurrentUser(user);
    return user;
  };

  const signIn = async (email: string, password: string) => {
    const user = await authService.signIn(email, password);
    setCurrentUser(user);
    return user;
  };

  const signOut = async () => {
    await authService.signOut();
    setCurrentUser(null);
  };

  return {
    currentUser,
    signUp,
    signIn,
    signOut,
    isAuthenticated: !!currentUser,
  };
}
