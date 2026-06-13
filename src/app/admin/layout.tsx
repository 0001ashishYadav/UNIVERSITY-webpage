"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ui/ProtectedRoute";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { 
  Building2, Newspaper, Megaphone, Calendar, 
  BarChart3, Users, Landmark, LogOut, Sun, Moon,
  ChevronRight, AlignJustify 
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white shrink-0 border-r border-slate-800">
          {/* Logo Brand */}
          <div className="h-16 flex items-center px-6 border-b border-slate-800 gap-2">
            <Landmark className="h-6 w-6 text-secondary" />
            <div>
              <span className="block font-serif font-bold text-sm tracking-wide text-white leading-tight">BHU Console</span>
              <span className="block text-[8px] tracking-widest uppercase font-semibold text-slate-400">Administration</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-grow py-6 px-4 space-y-1 text-xs">
            <Link 
              href="/admin" 
              className="flex items-center gap-3 px-4 py-3 bg-slate-850/50 hover:bg-slate-800 rounded-lg text-secondary transition-colors font-bold"
            >
              <BarChart3 className="h-4 w-4" />
              <span>Overall Console</span>
            </Link>
            <Link 
              href="/" 
              className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-lg text-slate-300 transition-colors"
            >
              <Landmark className="h-4 w-4 text-slate-500" />
              <span>View Live Website</span>
            </Link>
          </nav>

          {/* Footer User Info */}
          <div className="p-4 border-t border-slate-800 flex justify-between items-center text-xs">
            <div>
              <div className="font-bold truncate max-w-[120px]">{user?.name}</div>
              <div className="text-[9px] text-slate-400 font-semibold uppercase">{user?.role}</div>
            </div>
            <button 
              onClick={handleLogout}
              className="p-1.5 rounded-full hover:bg-slate-800 text-red-400 transition-colors"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-grow flex flex-col min-w-0">
          {/* Top Header */}
          <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 sticky top-0 z-30">
            <div className="flex items-center gap-3">
              <span className="font-serif font-bold text-base md:text-lg text-slate-850 dark:text-white">System Dashboard</span>
            </div>

            <div className="flex items-center gap-4">
              {/* Theme toggle */}
              <button 
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-300 transition-colors"
              >
                {theme === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
              </button>
              
              {/* User badge */}
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold font-serif uppercase">
                  {user?.name[0]}
                </div>
              </div>
            </div>
          </header>

          {/* Child content */}
          <main className="flex-grow p-6 md:p-8 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
