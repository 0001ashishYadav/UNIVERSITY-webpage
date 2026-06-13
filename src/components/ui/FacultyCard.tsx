import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Faculty } from "@/types";
import { Mail, GraduationCap, ChevronRight, FileText } from "lucide-react";
import { departmentsData } from "@/lib/data/departments";

export default function FacultyCard({ faculty }: { faculty: Faculty }) {
  // Find department name
  const dept = departmentsData.find((d) => d.slug === faculty.departmentSlug);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col md:flex-row h-full group relative">
      {/* Photo Column */}
      <div className="relative w-full md:w-1/3 min-h-[200px] md:min-h-full bg-slate-100 dark:bg-slate-850 shrink-0">
        <Image
          src={faculty.photo}
          alt={faculty.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          priority={false}
        />
        <div className="absolute top-3 left-3 bg-primary text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
          {dept ? dept.name.replace("Department of ", "").replace("Faculty of ", "") : "BHU"}
        </div>
      </div>

      {/* Info Column */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">
            {faculty.designation}
          </span>
          <h3 className="font-serif font-bold text-lg text-slate-800 dark:text-white group-hover:text-primary dark:group-hover:text-secondary transition-colors mb-2 leading-tight">
            {faculty.name}
          </h3>

          {/* Education */}
          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mb-3">
            <GraduationCap className="h-4 w-4 text-primary shrink-0" />
            <span className="line-clamp-1">{faculty.education[0]}</span>
          </div>

          {/* Research interests */}
          <div className="mb-4">
            <div className="flex gap-1.5 flex-wrap">
              {faculty.researchInterests.slice(0, 3).map((interest, idx) => (
                <span 
                  key={idx}
                  className="bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-600 dark:text-slate-350 px-2 py-0.5 rounded-full font-medium"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Card Footer Details */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between text-xs text-slate-500 dark:text-slate-450">
          <span className="flex items-center gap-1">
            <FileText className="h-3.5 w-3.5 text-slate-400" /> {faculty.publicationsCount} Publications
          </span>
          <span className="font-bold text-primary dark:text-secondary inline-flex items-center gap-1 group-hover:underline">
            Profile <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>

      {/* Profile Link Overlay */}
      <Link href={`/faculty/${faculty.slug}`} className="absolute inset-0 z-10" aria-label={`View profile of ${faculty.name}`} />
    </div>
  );
}
