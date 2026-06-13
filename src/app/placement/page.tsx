"use client";

import React, { useState, useEffect } from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Image from "next/image";
import { placementsData, placementTestimonials } from "@/lib/data/placements";
import { Award, GraduationCap, Users, Calendar, Quote, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { toast } from "react-hot-toast";

// Import Recharts
import { 
  ResponsiveContainer, ComposedChart, Line, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend 
} from "recharts";

export default function PlacementPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const breadcrumbs = [{ label: "Placements Cell" }];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />

        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-serif font-black text-3xl md:text-5xl leading-tight">Training & Placement Cell</h1>
            <p className="text-sm text-slate-200">
              Facilitating recruitments with international technology conglomerates, corporate consultancies, and PSUs.
            </p>
          </div>
        </div>

        {/* Statistics Panels */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
          
          {/* Key metrics grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Highest CTC Package", value: placementsData.highestPackage, icon: Award },
              { label: "Average Package", value: placementsData.averagePackage, icon: GraduationCap },
              { label: "Recruitment Rate", value: placementsData.recruitmentRate, icon: Users }
            ].map((metric, idx) => {
              const Icon = metric.icon;
              return (
                <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm text-center">
                  <Icon className="h-8 w-8 text-primary dark:text-secondary mx-auto mb-3" />
                  <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block mb-1">{metric.label}</span>
                  <p className="font-serif font-bold text-base text-slate-800 dark:text-white leading-tight">{metric.value}</p>
                </div>
              );
            })}
          </div>

          {/* Chart Display */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="font-serif font-bold text-xl mb-6">Year-Wise Placement Diagnostics</h2>
            <div className="h-72">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={placementsData.yearWiseStats}>
                    <CartesianGrid stroke="#f1f5f9" />
                    <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} />
                    <YAxis yAxisId="left" stroke="#94a3b8" fontSize={11} label={{ value: 'LPA', angle: -90, position: 'insideLeft' }} />
                    <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" fontSize={11} label={{ value: 'Rate %', angle: 90, position: 'insideRight' }} />
                    <Tooltip />
                    <Legend />
                    <Bar yAxisId="left" dataKey="averagePackage" name="Avg Package (LPA)" fill="#8B0000" radius={[4, 4, 0, 0]} />
                    <Line yAxisId="right" type="monotone" dataKey="placementRate" name="Placement Rate (%)" stroke="#DAA520" strokeWidth={2} />
                  </ComposedChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full bg-slate-100 dark:bg-slate-800 rounded animate-pulse" />
              )}
            </div>
          </div>

          {/* Recruiter Log marquee static grid */}
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-serif font-bold text-2xl text-slate-850 dark:text-white">Top Recruiting Boards</h2>
              <p className="text-xs text-slate-500 mt-2">Connecting our campus directly with global industry forces.</p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {placementsData.topRecruiters.map((rec, rIdx) => (
                <div 
                  key={rIdx}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-4 flex items-center justify-center h-20 shadow-sm"
                >
                  <Image
                    src={rec.logo}
                    alt={rec.name}
                    width={100}
                    height={50}
                    className="object-contain filter grayscale dark:invert hover:grayscale-0 dark:hover:invert-0 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Student placement testimonials */}
          <div className="pt-12 border-t border-slate-200 dark:border-slate-800 space-y-8">
            <h2 className="font-serif font-bold text-2xl text-slate-850 dark:text-white text-center">Placement Success Testimonials</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {placementTestimonials.map((t, tIdx) => (
                <div 
                  key={tIdx}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex gap-4 items-start relative group"
                >
                  <Quote className="absolute top-4 right-4 h-8 w-8 text-slate-100 dark:text-slate-800" />
                  <div className="relative h-14 w-14 rounded-full overflow-hidden shrink-0 border-2 border-primary">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs italic text-slate-600 dark:text-slate-400">&ldquo;{t.quote}&rdquo;</p>
                    <div>
                      <h4 className="font-serif font-bold text-sm text-primary dark:text-secondary">{t.name}</h4>
                      <p className="text-[10px] text-slate-500 font-bold uppercase">{t.batch} | {t.designation} at {t.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
