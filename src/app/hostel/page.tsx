"use client";

import React from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Image from "next/image";
import { hostelData } from "@/lib/data/hostel";
import { Users, User, ShieldCheck, CreditCard, ChevronRight } from "lucide-react";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/Button";

export default function HostelPage() {
  const breadcrumbs = [{ label: "Hostels & Housing" }];

  const handleApply = (name: string) => {
    toast.success(`Hostel application for ${name} initiated! Please log in to your student portal to complete the registration.`);
  };

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />

        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-serif font-black text-3xl md:text-5xl leading-tight">Hostel Accommodation</h1>
            <p className="text-sm text-slate-200">
              Providing secure, vibrant, and highly affordable residential facilities for students across the main campus.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Hostel Cards Columns (takes 2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {hostelData.map((hostel, idx) => (
                <div 
                  key={idx}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    {/* Image cover */}
                    <div className="relative h-44 w-full bg-slate-100 dark:bg-slate-855">
                      <Image
                        src={hostel.image}
                        alt={hostel.name}
                        fill
                        className="object-cover"
                      />
                      <span className="absolute top-3 left-3 bg-primary text-white text-[9px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                        {hostel.type} Hostel
                      </span>
                    </div>

                    {/* Content info */}
                    <div className="p-5 space-y-4">
                      <h3 className="font-serif font-bold text-base md:text-lg text-slate-800 dark:text-white leading-snug">
                        {hostel.name}
                      </h3>
                      
                      <div className="grid grid-cols-2 gap-3 text-xs text-slate-500 dark:text-slate-400 pb-3 border-b border-slate-100 dark:border-slate-850">
                        <div className="flex items-center gap-1.5">
                          <Users className="h-4 w-4 text-primary" />
                          <span>Cap: {hostel.capacity} Rooms</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <User className="h-4 w-4 text-primary" />
                          <span className="truncate">Warden: {hostel.warden}</span>
                        </div>
                      </div>

                      {/* Amenities */}
                      <div className="space-y-2">
                        <h4 className="text-[10px] font-bold text-slate-450 uppercase tracking-widest">Amenities</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {hostel.facilities.slice(0, 4).map((fac, fIdx) => (
                            <span 
                              key={fIdx}
                              className="bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 text-[10px] text-slate-650 dark:text-slate-400 px-2 py-0.5 rounded"
                            >
                              {fac}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer details */}
                  <div className="p-5 border-t border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/40 flex justify-between items-center text-xs">
                    <div>
                      <span className="text-slate-400 block text-[9px] uppercase tracking-wider">Yearly Fees</span>
                      <span className="font-bold text-primary dark:text-secondary text-sm">{hostel.fees}</span>
                    </div>
                    <Button 
                      onClick={() => handleApply(hostel.name)}
                      variant="primary" 
                      className="font-bold text-[10px] px-3.5 py-1.5 flex items-center gap-1 uppercase"
                    >
                      Apply <ChevronRight className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Regulations & Guidelines */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Rules card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-base text-slate-850 dark:text-white border-b pb-2 flex items-center gap-2">
                <ShieldCheck className="h-4.5 w-4.5 text-primary" /> General Directives
              </h3>
              
              <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed list-disc pl-4">
                <li>Hostel allocations are strictly on merit and distance considerations.</li>
                <li>Biometric attendance is registered in girls complex by 09:30 PM.</li>
                <li>Mess adjustments must be reported to the cooperative mess warden before 5th of each month.</li>
                <li>Ragging in any form is strictly prohibited on campus under UGC rules.</li>
              </ul>
            </div>

            {/* Fee detail stubs */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-base text-slate-850 dark:text-white border-b pb-2 flex items-center gap-2">
                <CreditCard className="h-4.5 w-4.5 text-primary" /> Refund & Billing
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Hostel deposit fees are partially refundable at the end of the academic year, subject to no-dues clearance from warden offices.
              </p>
            </div>

          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
