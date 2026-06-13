"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/types";
import { Landmark, Mail, Lock, User, ArrowRight, ShieldAlert } from "lucide-react";
import { toast } from "react-hot-toast";
import PublicLayout from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const { login, user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("student");
  const [formLoading, setFormLoading] = useState(false);

  // If already logged in, redirect
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === "admin") {
        router.push("/admin");
      } else {
        router.push(`/${user.role}-portal`);
      }
    }
  }, [isAuthenticated, user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }

    setFormLoading(true);
    try {
      const success = await login(email, role);
      if (success) {
        toast.success(`Logged in successfully as ${role}!`);
        if (role === "admin") {
          router.push("/admin");
        } else {
          router.push(`/${role}-portal`);
        }
      } else {
        toast.error("Invalid credentials for the selected role. Please check demo accounts details.");
      }
    } catch (err) {
      toast.error("Failed to authenticate. Try again.");
    } finally {
      setFormLoading(false);
    }
  };

  // Quick fill helper
  const handleQuickFill = (targetRole: UserRole) => {
    setRole(targetRole);
    setEmail(`${targetRole}@bhu.ac.in`);
    setPassword(`${targetRole}123`);
  };

  return (
    <PublicLayout>
      <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
        {/* Decorative backdrop glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-md w-full space-y-8 relative z-10">
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex bg-primary text-secondary p-3.5 rounded-full shadow-md mb-4">
              <Landmark className="h-8 w-8" />
            </div>
            <h2 className="font-serif font-extrabold text-3xl text-slate-800 dark:text-white tracking-tight">
              Portal Login
            </h2>
            <p className="mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Access your student records, faculty dashboard, or admin console.
            </p>
          </div>

          {/* Main Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 shadow-xl">
            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Role Select Buttons */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Select User Role
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["student", "faculty", "admin"] as UserRole[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                        role === r
                          ? "bg-primary text-white border-primary shadow-sm"
                          : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-850 text-slate-600 dark:text-slate-450 hover:bg-slate-100"
                      }`}
                    >
                      {r.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-650 dark:text-slate-350">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={`${role}@bhu.ac.in`}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors text-slate-800 dark:text-white"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-650 dark:text-slate-350">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors text-slate-800 dark:text-white"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={formLoading}
                variant="primary"
                className="w-full py-2.5 flex items-center justify-center gap-2 font-bold text-sm shadow-md"
              >
                {formLoading ? "Authenticating..." : "Secure Sign In"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            {/* Quick Demo Helper Section */}
            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400 font-semibold">
                <ShieldAlert className="h-4.5 w-4.5 shrink-0" />
                <span>Demo Accounts (Quick-click to fill)</span>
              </div>
              <div className="flex flex-col gap-2">
                {(["student", "faculty", "admin"] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => handleQuickFill(r)}
                    className="text-[11px] text-left px-3 py-2 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-850 rounded border border-slate-100 dark:border-slate-800 flex justify-between items-center text-slate-600 dark:text-slate-400 font-medium group"
                  >
                    <span>Log in as <strong className="text-slate-800 dark:text-white capitalize">{r}</strong></span>
                    <span className="text-[10px] bg-white dark:bg-slate-900 border px-1.5 rounded text-slate-400 dark:text-slate-500 font-mono group-hover:text-primary dark:group-hover:text-secondary transition-colors">
                      {r}@bhu.ac.in
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
