import React from "react";
import Link from "next/link";
import { Program } from "@/types";
import { Clock, Users, BookOpen, ChevronRight } from "lucide-react";

export default function ProgramCard({ program }: { program: Program }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full group">
      {/* Program Header */}
      <div className="bg-gradient-to-r from-primary to-primary-light p-5 text-white">
        <span className="inline-block bg-secondary text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-2">
          {program.degreeType} Program
        </span>
        <h3 className="font-serif font-bold text-lg leading-snug group-hover:text-secondary transition-colors line-clamp-2">
          {program.name}
        </h3>
      </div>

      {/* Program Details */}
      <div className="p-5 flex-grow flex flex-col">
        <div className="grid grid-cols-2 gap-4 text-xs text-slate-500 dark:text-slate-400 mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-primary shrink-0" />
            <span>{program.duration}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-primary shrink-0" />
            <span>{program.seats} Seats</span>
          </div>
        </div>

        {/* Highlights */}
        <div className="flex-grow">
          <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-1">
            <BookOpen className="h-3 w-3 text-secondary" /> Curriculum Highlights
          </h4>
          <ul className="space-y-1.5">
            {program.highlights.slice(0, 3).map((item, idx) => (
              <li key={idx} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-1">
                <span className="text-primary dark:text-secondary mt-0.5">•</span>
                <span className="line-clamp-1">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Link */}
        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-primary dark:text-secondary group-hover:underline">
          <span>View Details & Eligibility</span>
          <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* Direct Link wrapper */}
      <Link href={`/academics/programs/${program.slug}`} className="absolute inset-0 z-10" aria-label={`View ${program.name}`} />
    </div>
  );
}
