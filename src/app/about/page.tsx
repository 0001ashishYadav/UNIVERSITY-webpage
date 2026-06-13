"use client";

import React from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Timeline from "@/components/modules/Timeline";
import { universityData } from "@/lib/data/university";
import { Landmark, Compass, Eye, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  const bTitle = [{ label: "About BHU" }];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={bTitle} />
        
        {/* Banner Section */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-serif font-black text-3xl md:text-5xl leading-tight">About BHU</h1>
            <p className="text-sm md:text-base text-slate-200 font-medium">
              Established in 1916 by Pandit Madan Mohan Malaviya, Banaras Hindu University is one of the largest residential universities in Asia.
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* History */}
            <div className="space-y-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 shadow-sm">
              <h2 className="font-serif font-bold text-2xl text-slate-850 dark:text-white flex items-center gap-2">
                <Landmark className="h-6 w-6 text-primary dark:text-secondary" /> History & Legacy
              </h2>
              <div className="h-0.5 w-12 bg-primary dark:bg-secondary" />
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-450 leading-relaxed pt-2">
                {universityData.aboutText}
              </p>
            </div>

            {/* Vision and Mission */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Vision */}
              <div className="space-y-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
                <div className="bg-primary/5 h-10 w-10 rounded-lg flex items-center justify-center text-primary dark:text-secondary">
                  <Eye className="h-5 w-5" />
                </div>
                <h3 className="font-serif font-bold text-lg text-slate-850 dark:text-white">Our Vision</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {universityData.vision}
                </p>
              </div>
              {/* Mission */}
              <div className="space-y-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
                <div className="bg-primary/5 h-10 w-10 rounded-lg flex items-center justify-center text-primary dark:text-secondary">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="font-serif font-bold text-lg text-slate-850 dark:text-white">Our Mission</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {universityData.mission}
                </p>
              </div>
            </div>

            {/* Historical Timeline */}
            <div className="space-y-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 shadow-sm">
              <h2 className="font-serif font-bold text-2xl text-slate-850 dark:text-white">Milestones through Time</h2>
              <div className="h-0.5 w-12 bg-primary dark:bg-secondary" />
              <Timeline />
            </div>

          </div>

          {/* Right sidebar details */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Accreditation details */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-base text-slate-850 dark:text-white border-b pb-2">Accreditations</h3>
              <div className="space-y-3.5 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-550">NAAC Grade</span>
                  <span className="bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded text-[10px]">
                    {universityData.naacGrade}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-550">NIRF University Rank</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    Rank {universityData.nirfRank}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-550">Established</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    Year {universityData.established}
                  </span>
                </div>
              </div>
            </div>

            {/* University Motto Card */}
            <div className="bg-gradient-to-br from-primary to-primary-dark text-white rounded-xl p-6 shadow-md text-center space-y-3">
              <h4 className="font-serif font-bold text-xl text-secondary">
                {universityData.motto}
              </h4>
              <p className="text-xs italic text-slate-200">
                &ldquo;{universityData.mottoTranslation}&rdquo;
              </p>
            </div>

          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
