"use client";

import React from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Image from "next/image";
import { alumniData } from "@/lib/data/alumni";
import { Award, Compass, MessageSquare, Quote } from "lucide-react";

export default function AlumniPage() {
  const breadcrumbs = [{ label: "Alumni Network" }];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />

        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-serif font-black text-3xl md:text-5xl leading-tight">Notable BHU Alumni</h1>
            <p className="text-sm text-slate-200">
              Celebrating our historic graduates who have shaped industries, administration, sciences, and arts across the globe.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif font-bold text-2xl text-slate-850 dark:text-white">Alumni Hall of Fame</h2>
            <p className="text-xs text-slate-500 mt-2">Honoring standard-bearers who carries the torch of Malaviya&apos;s vision.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {alumniData.map((alumni, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-6 relative group"
              >
                <Quote className="absolute top-4 right-4 h-10 w-10 text-slate-100 dark:text-slate-800" />
                
                {/* Image */}
                <div className="relative h-28 w-28 rounded-xl overflow-hidden shrink-0 border border-slate-200 dark:border-slate-800 mx-auto sm:mx-0 shadow">
                  <Image
                    src={alumni.image}
                    alt={alumni.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Details */}
                <div className="space-y-3 flex-grow text-xs">
                  <div>
                    <span className="bg-primary/5 dark:bg-secondary/5 border border-primary/10 dark:border-secondary/10 text-primary dark:text-secondary text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {alumni.batch}
                    </span>
                    <h3 className="font-serif font-bold text-base md:text-lg text-slate-850 dark:text-white mt-1 group-hover:text-primary dark:group-hover:text-secondary transition-colors leading-tight">
                      {alumni.name}
                    </h3>
                    <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">{alumni.designation} at {alumni.company}</p>
                  </div>

                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic pr-4">
                    &ldquo;{alumni.quote}&rdquo;
                  </p>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-850 flex items-center gap-1 text-[10px] text-slate-500">
                    <Award className="h-4 w-4 text-primary shrink-0" />
                    <span className="font-semibold line-clamp-1">{alumni.achievement}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
