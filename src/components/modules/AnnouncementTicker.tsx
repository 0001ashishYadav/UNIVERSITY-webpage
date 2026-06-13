"use client";

import React from "react";
import Link from "next/link";
import { noticesData } from "@/lib/data/notices";
import { Megaphone, ArrowRight } from "lucide-react";

export default function AnnouncementTicker() {
  const urgentNotices = noticesData.filter((n) => n.isUrgent);

  return (
    <div className="bg-primary text-white border-y border-primary-dark shadow-sm relative overflow-hidden h-10 flex items-center z-30">
      {/* Title Tag */}
      <div className="bg-secondary text-slate-900 px-4 h-full flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider shrink-0 z-10 shadow-lg">
        <Megaphone className="h-4 w-4 text-primary animate-bounce" />
        <span>Updates</span>
      </div>

      {/* Marquee Wrapper */}
      <div className="w-full overflow-hidden relative flex items-center h-full">
        <div className="flex gap-16 whitespace-nowrap animate-marquee-infinite hover:[animation-play-state:paused] cursor-pointer">
          {/* We duplicate notices to ensure seamless infinite looping */}
          {[...urgentNotices, ...urgentNotices, ...urgentNotices].map((notice, idx) => (
            <Link 
              key={idx} 
              href={notice.url}
              className="inline-flex items-center gap-2 text-xs font-semibold hover:text-secondary hover:underline transition-colors"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-secondary shrink-0" />
              <span>{notice.title}</span>
              <span className="text-[10px] bg-primary-dark border border-primary-light px-1.5 py-0.5 rounded text-slate-300">
                {notice.date}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
