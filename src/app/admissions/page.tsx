"use client";

import React from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Link from "next/link";
import { GraduationCap, ArrowRight, ShieldCheck, Calendar, BookOpen } from "lucide-react";

export default function AdmissionsPage() {
  const breadcrumbs = [{ label: "Admissions" }];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />

        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-serif font-black text-3xl md:text-5xl leading-tight">Admissions 2026-27</h1>
            <p className="text-sm text-slate-200">
              Your gateway to joining Banaras Hindu University. Find instructions, eligibility codes, and portals.
            </p>
          </div>
        </div>

        {/* Admissions categories */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif font-bold text-2xl text-slate-855 dark:text-white">Admission Levels</h2>
            <p className="text-xs text-slate-505 mt-2">Select your study path level to view instructions and counseling details.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Undergraduate (UG)",
                desc: "Admissions to B.Sc.(Hons), B.A.(Hons), B.Com(Hons), B.Tech, and MBBS programs via CUET-UG & NEET scores.",
                link: "/admissions/undergraduate"
              },
              {
                title: "Postgraduate (PG)",
                desc: "Admissions to M.Sc., M.A., MCA, MBA, and LL.M. courses based on NTA CUET-PG scores.",
                link: "/admissions/postgraduate"
              },
              {
                title: "Doctor of Philosophy (PhD)",
                desc: "Doctoral research admissions conducted through BHU Research Entrance Test (RET) or exempted NET/GATE slots.",
                link: "/admissions/phd"
              }
            ].map((level, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group relative"
              >
                <div className="space-y-4">
                  <GraduationCap className="h-10 w-10 text-primary dark:text-secondary" />
                  <h3 className="font-serif font-bold text-lg text-slate-850 dark:text-white group-hover:text-primary dark:group-hover:text-secondary transition-colors leading-tight">
                    {level.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {level.desc}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between text-xs font-bold text-primary dark:text-secondary group-hover:underline">
                  <span>View Requirements</span>
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
                {/* Overlay link */}
                <Link href={level.link} className="absolute inset-0 z-10" aria-label={`View ${level.title}`} />
              </div>
            ))}
          </div>

          {/* Admission steps */}
          <div className="pt-12 border-t border-slate-200 dark:border-slate-800">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="font-serif font-bold text-2xl text-slate-855 dark:text-white">Admission Process Flow</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center text-xs">
              {[
                { step: "01", title: "Apply & Sit Entrance", desc: "Submit CUET, NEET, or RET applications and qualify on criteria lists." },
                { step: "02", title: "BHU Counselling", desc: "Register online on the BHU admissions counseling page uploading sheets." },
                { step: "03", title: "Seat Allocation", desc: "View round cut-offs and verify seat allotment results in student portals." },
                { step: "04", title: "Document Lock", desc: "Pay semester fee deposit online and lock admission registries." }
              ].map((flow, fIdx) => (
                <div key={fIdx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-2.5">
                  <div className="text-primary dark:text-secondary font-serif font-black text-2xl">{flow.step}</div>
                  <h4 className="font-bold text-slate-800 dark:text-white leading-tight">{flow.title}</h4>
                  <p className="text-slate-500 leading-relaxed">{flow.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
