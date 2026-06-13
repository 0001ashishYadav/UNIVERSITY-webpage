"use client";

import React, { useState } from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import FacultyCard from "@/components/ui/FacultyCard";
import FilterSidebar from "@/components/modules/FilterSidebar";
import { facultyData } from "@/lib/data/faculty";
import { departmentsData } from "@/lib/data/departments";

export default function FacultyDirectoryPage() {
  const [searchValue, setSearchValue] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({
    department: [],
    designation: []
  });

  const handleFilterChange = (groupId: string, selectedValues: string[]) => {
    setSelectedFilters((prev) => ({ ...prev, [groupId]: selectedValues }));
  };

  const handleClear = () => {
    setSelectedFilters({ department: [], designation: [] });
    setSearchValue("");
  };

  // Filter faculty members
  const filteredFaculty = facultyData.filter((fac) => {
    const matchesSearch = fac.name.toLowerCase().includes(searchValue.toLowerCase()) || 
                          fac.researchInterests.some((interest) => interest.toLowerCase().includes(searchValue.toLowerCase()));
    
    const deptFilters = selectedFilters.department || [];
    const matchesDept = deptFilters.length === 0 || deptFilters.includes(fac.departmentSlug);
    
    const desigFilters = selectedFilters.designation || [];
    const matchesDesig = desigFilters.length === 0 || desigFilters.some((d) => fac.designation.includes(d));

    return matchesSearch && matchesDept && matchesDesig;
  });

  // Map departments options
  const deptOptions = departmentsData.map((d) => ({
    value: d.slug,
    label: d.name.replace("Department of ", "").replace("Faculty of ", "")
  }));

  const filterGroups = [
    {
      id: "department",
      title: "Departments",
      options: deptOptions
    },
    {
      id: "designation",
      title: "Designations",
      options: [
        { value: "Professor", label: "Professor" },
        { value: "Associate Professor", label: "Associate Professor" },
        { value: "Assistant Professor", label: "Assistant Professor" }
      ]
    }
  ];

  const breadcrumbs = [{ label: "Faculty Directory" }];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-12 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-serif font-black text-3xl md:text-5xl leading-tight">Faculty Directory</h1>
            <p className="text-sm text-slate-200">
              Find scholars, academic professors, and heads of labs conducting active research at BHU.
            </p>
          </div>
        </div>

        {/* Content Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <FilterSidebar
              groups={filterGroups}
              selectedFilters={selectedFilters}
              onChange={handleFilterChange}
              onClear={handleClear}
              searchPlaceholder="Search faculty or interests..."
              searchValue={searchValue}
              onSearchChange={setSearchValue}
            />
          </div>

          {/* Faculty Grid */}
          <div className="lg:col-span-3 space-y-8">
            {filteredFaculty.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-slate-900 border rounded-xl text-slate-500 text-sm">
                No faculty members match your parameters.
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {filteredFaculty.map((fac) => (
                  <FacultyCard key={fac.slug} faculty={fac} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
