"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/types";
import { toast } from "react-hot-toast";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        toast.error("Access denied. Please log in first.");
        router.push("/login");
      } else if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        toast.error(`Access denied. This portal is restricted to ${allowedRoles.join(" or ")} accounts.`);
        router.push(`/${user.role}-portal`);
      }
    }
  }, [isLoading, isAuthenticated, user, allowedRoles, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Authenticating session...</p>
        </div>
      </div>
    );
  }

  // If authenticated and role is allowed, render the portal children
  if (isAuthenticated && user && (!allowedRoles || allowedRoles.includes(user.role))) {
    return <>{children}</>;
  }

  // Fallback loading states
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <div className="h-10 w-32 bg-slate-200 dark:bg-slate-800 rounded"></div>
        <div className="h-4 w-48 bg-slate-200 dark:bg-slate-800 rounded"></div>
      </div>
    </div>
  );
}
