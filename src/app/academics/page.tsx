"use client";

import React, { useState } from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import FilterSidebar from "@/components/modules/FilterSidebar";
import ProgramCard from "@/components/ui/ProgramCard";
import { programsData } from "@/lib/data/programs";
import { departmentsData } from "@/lib/data/departments";
import { GraduationCap, Building2 } from "lucide-react";
import Link from "next/link";

export default function AcademicsPage() {
  const [searchValue, setSearchValue] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({
    degreeType: [],
    department: []
  });

  const handleFilterChange = (groupId: string, selectedValues: string[]) => {
    setSelectedFilters((prev) => ({ ...prev, [groupId]: selectedValues }));
  };

  const handleClear = () => {
    setSelectedFilters({ degreeType: [], department: [] });
    setSearchValue("");
  };

  // Filter programs
  const filteredPrograms = programsData.filter((prog) => {
    const matchesSearch = prog.name.toLowerCase().includes(searchValue.toLowerCase()) || 
                          prog.highlights.some(h => h.toLowerCase().includes(searchValue.toLowerCase()));
    
    const degreeFilters = selectedFilters.degreeType || [];
    const matchesDegree = degreeFilters.length === 0 || degreeFilters.includes(prog.degreeType);
    
    const deptFilters = selectedFilters.department || [];
    const matchesDept = deptFilters.length === 0 || deptFilters.includes(prog.departmentSlug);

    return matchesSearch && matchesDegree && matchesDept;
  });

  // Map departments to options
  const deptOptions = departmentsData.map((d) => ({
    value: d.slug,
    label: d.name.replace("Department of ", "").replace("Faculty of ", "")
  }));

  const filterGroups = [
    {
      id: "degreeType",
      title: "Degree Level",
      options: [
        { value: "UG", label: "Undergraduate (UG)" },
        { value: "PG", label: "Postgraduate (PG)" },
        { value: "PhD", label: "Doctor of Philosophy (PhD)" }
      ]
    },
    {
      id: "department",
      title: "Departments",
      options: deptOptions
    }
  ];

  const breadcrumbs = [{ label: "Academics" }];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-12 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-serif font-black text-3xl md:text-5xl leading-tight">Academic Offerings</h1>
            <p className="text-sm text-slate-200">
              Browse through our 15+ academic departments and 30+ comprehensive degree programs.
            </p>
          </div>
        </div>

        {/* Content Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Filters */}
          <div className="lg:col-span-1 space-y-6">
            <FilterSidebar
              groups={filterGroups}
              selectedFilters={selectedFilters}
              onChange={handleFilterChange}
              onClear={handleClear}
              searchPlaceholder="Search programs..."
              searchValue={searchValue}
              onSearchChange={setSearchValue}
            />

            {/* Quick Departments list */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
              <h3 className="font-serif font-bold text-sm text-slate-800 dark:text-white border-b pb-2 mb-3 flex items-center gap-1.5">
                <Building2 className="h-4.5 w-4.5 text-primary" /> Key Departments
              </h3>
              <ul className="space-y-2 text-xs">
                {departmentsData.slice(0, 8).map((dept) => (
                  <li key={dept.slug}>
                    <Link href={`/academics/departments/${dept.slug}`} className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-secondary hover:underline truncate block">
                      {dept.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Programs Grid */}
          <div className="lg:col-span-3 space-y-8">
            <div className="flex justify-between items-center border-b pb-3">
              <h2 className="font-serif font-bold text-xl text-slate-855 dark:text-white flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" /> Degree Programs ({filteredPrograms.length})
              </h2>
            </div>

            {filteredPrograms.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-slate-900 border rounded-xl text-slate-500 text-sm">
                No programs match your search parameters.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredPrograms.map((prog) => (
                  <ProgramCard key={prog.slug} program={prog} />
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
