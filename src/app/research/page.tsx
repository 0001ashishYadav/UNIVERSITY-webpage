"use client";

import React, { useState } from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ResearchCard from "@/components/ui/ResearchCard";
import FilterSidebar from "@/components/modules/FilterSidebar";
import { researchData } from "@/lib/data/research";
import { FlaskConical } from "lucide-react";

export default function ResearchPage() {
  const [searchValue, setSearchValue] = useState("");

  const filteredCenters = researchData.filter((center) =>
    center.name.toLowerCase().includes(searchValue.toLowerCase()) ||
    center.description.toLowerCase().includes(searchValue.toLowerCase())
  );

  const breadcrumbs = [{ label: "Research Overview" }];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-12 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-serif font-black text-3xl md:text-5xl leading-tight">Research & Innovation</h1>
            <p className="text-sm text-slate-200">
              Expanding scientific boundaries, archiving ancient manuscripts, and engineering next-generation technologies.
            </p>
          </div>
        </div>

        {/* Content Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Search Research Hubs</label>
              <input
                type="text"
                placeholder="Search centers..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full bg-slate-55 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary text-slate-800 dark:text-white"
              />
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-3 text-xs">
              <h4 className="font-bold border-b pb-2 flex items-center gap-1.5"><FlaskConical className="h-4.5 w-4.5 text-primary" /> Active Statistics</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Centers</span>
                  <span className="font-bold text-slate-800 dark:text-white">8 Centers</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Active Patents</span>
                  <span className="font-bold text-slate-800 dark:text-white">32 Patents</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Annual Grants</span>
                  <span className="font-bold text-slate-800 dark:text-white">₹45+ Crores</span>
                </div>
              </div>
            </div>
          </div>

          {/* Centers list */}
          <div className="lg:col-span-3 space-y-8">
            <h2 className="font-serif font-bold text-xl border-b pb-3">Specialized Research Centers ({filteredCenters.length})</h2>
            
            {filteredCenters.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-slate-900 border rounded-xl text-slate-505 text-sm">
                No research centers match your parameters.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredCenters.map((center) => (
                  <ResearchCard key={center.slug} center={center} />
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
