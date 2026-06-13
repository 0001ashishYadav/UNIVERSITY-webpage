"use client";

import React from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/Button";
import { Calendar, HelpCircle, FileText, Download } from "lucide-react";

export default function UGAdmissionsPage() {
  const breadcrumbs = [
    { label: "Admissions", href: "/admissions" },
    { label: "Undergraduate (UG)" }
  ];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm">
            <h1 className="font-serif font-black text-2xl md:text-3xl text-slate-850 dark:text-white border-b pb-3">UG Admissions 2026-27</h1>
            
            <p className="text-xs md:text-sm text-slate-605 dark:text-slate-400 leading-relaxed font-medium">
              Undergraduate admissions to Banaras Hindu University for various honors courses like B.Sc. (Hons), B.A. (Hons), B.Com. (Hons), B.Tech., and MBBS are managed centrally based on merit rankings in competitive entrance exams.
            </p>

            <div className="space-y-4 pt-4">
              <h3 className="font-serif font-bold text-lg text-slate-800 dark:text-white">Admission Criteria</h3>
              <ul className="space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                <li className="flex gap-2 items-start">
                  <span className="text-primary font-bold">•</span>
                  <span>**CUET-UG Score:** Mandatory for General Honors courses (Arts, Sciences, Commerce, Sanskrit).</span>
                </li>
                <li className="flex gap-2 items-start">
                  <span className="text-primary font-bold">•</span>
                  <span>**NEET-UG Score:** Mandatory for MBBS & BAMS courses under Institute of Medical Sciences.</span>
                </li>
                <li className="flex gap-2 items-start">
                  <span className="text-primary font-bold">•</span>
                  <span>**JEE-Advanced Rank:** Mandatory for B.Tech programs at IIT-BHU.</span>
                </li>
              </ul>
            </div>

            {/* Timelines */}
            <div className="space-y-4 pt-4">
              <h3 className="font-serif font-bold text-lg text-slate-800 dark:text-white flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" /> Key Counseling Timelines
              </h3>
              
              <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden text-xs">
                <div className="bg-slate-50 dark:bg-slate-950 px-4 py-2 font-bold text-slate-500 flex justify-between border-b border-slate-200 dark:border-slate-800">
                  <span>Milestone Stage</span>
                  <span>Date Target</span>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  <div className="px-4 py-2.5 flex justify-between">
                    <span>Counselling Registrations Start</span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">June 10, 2026</span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between">
                    <span>Round-1 Seat Allocation Cutoffs</span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">July 05, 2026</span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between">
                    <span>Document verification & fee locks</span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">July 08-12, 2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: PDF guides & application */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-base text-slate-855 dark:text-white border-b pb-2">Information Bulletins</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Download the official information bulletin detailing seat matrices, reservations, and center codes.
              </p>
              <Button
                onClick={() => toast.success("UG Admission Guide PDF download initiated!")}
                variant="outline"
                className="w-full font-bold flex items-center justify-center gap-1.5 text-xs py-2.5"
              >
                <Download className="h-4 w-4" /> Download UG Bulletin PDF
              </Button>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-base text-slate-855 dark:text-white border-b pb-2 flex items-center gap-1.5">
                <HelpCircle className="h-4.5 w-4.5 text-primary" /> Admissions Helpdesk
              </h3>
              <div className="text-[11px] text-slate-500 space-y-1 leading-relaxed">
                <p>Registrar office admissions line:</p>
                <div className="font-bold text-slate-800 dark:text-white">Phone: +91-542-2368412</div>
                <div className="font-bold text-slate-800 dark:text-white">Email: admission.ug@bhu.ac.in</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
