"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Home, UserCheck, Calendar, Search, PhoneCall } from "lucide-react";

export default function MobileBottomNav({ onSearchTrigger }: { onSearchTrigger?: () => void }) {
  const pathname = usePathname();
  const { user, isAuthenticated } = useAuth();

  const getPortalLink = () => {
    if (isAuthenticated && user) {
      return `/${user.role}-portal`;
    }
    return "/login";
  };

  const navItems = [
    {
      label: "Home",
      icon: Home,
      href: "/",
      active: pathname === "/"
    },
    {
      label: "Portal",
      icon: UserCheck,
      href: getPortalLink(),
      active: pathname.includes("-portal") || pathname === "/login"
    },
    {
      label: "Search",
      icon: Search,
      action: onSearchTrigger,
      active: false
    },
    {
      label: "Events",
      icon: Calendar,
      href: "/events",
      active: pathname.includes("/events")
    },
    {
      label: "Contact",
      icon: PhoneCall,
      href: "/contact",
      active: pathname === "/contact"
    }
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 w-full bg-white/80 dark:bg-slate-950/85 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 py-2.5 z-40 shadow-lg">
      <div className="flex justify-around items-center px-4 max-w-md mx-auto">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          
          if (item.action) {
            return (
              <button
                key={idx}
                onClick={item.action}
                className="flex flex-col items-center justify-center gap-1 text-[10px] font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-secondary focus:outline-none"
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={idx}
              href={item.href || "/"}
              className={`flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors ${
                item.active 
                  ? "text-primary dark:text-secondary font-bold scale-105" 
                  : "text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-secondary"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
