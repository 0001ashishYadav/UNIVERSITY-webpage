import React from "react";
import Image from "next/image";
import { placementsData } from "@/lib/data/placements";

export default function RecruitersMarquee() {
  const recruiters = placementsData.topRecruiters;

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 py-10 overflow-hidden relative">
      {/* Visual Overlays for fade effect at edges */}
      <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-slate-50 to-transparent dark:from-slate-950 z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-slate-50 to-transparent dark:from-slate-950 z-10 pointer-events-none" />

      {/* Marquee Content */}
      <div className="flex overflow-hidden">
        <div className="flex gap-20 whitespace-nowrap animate-marquee-infinite">
          {/* Loop recruiters twice for seamless infinity scroll */}
          {[...recruiters, ...recruiters, ...recruiters, ...recruiters].map((company, idx) => (
            <div 
              key={idx} 
              className="inline-flex flex-col items-center justify-center shrink-0 group"
            >
              {/* Logo Frame */}
              <div className="relative h-14 w-28 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow group-hover:scale-105 transition-transform duration-300">
                <Image
                  src={company.logo}
                  alt={company.name}
                  width={90}
                  height={45}
                  className="object-contain filter grayscale dark:invert group-hover:grayscale-0 dark:group-hover:invert-0 transition-all duration-300"
                />
              </div>
              <span className="text-[10px] font-semibold text-slate-450 mt-2 tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                {company.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
