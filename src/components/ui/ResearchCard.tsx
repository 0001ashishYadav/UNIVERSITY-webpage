import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ResearchCenter } from "@/types";
import { FlaskConical, User, Landmark, ChevronRight } from "lucide-react";

export default function ResearchCard({ center }: { center: ResearchCenter }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full group relative">
      {/* Visual cover */}
      <div className="relative w-full h-44 bg-slate-100 dark:bg-slate-850 overflow-hidden shrink-0">
        <Image
          src={center.image}
          alt={center.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-primary text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
          <FlaskConical className="h-3 w-3" /> Research Hub
        </div>
      </div>

      {/* Description */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          {/* Title */}
          <h3 className="font-serif font-bold text-base md:text-lg text-slate-800 dark:text-white group-hover:text-primary dark:group-hover:text-secondary transition-colors line-clamp-2 leading-snug mb-3">
            {center.name}
          </h3>

          {/* Director details */}
          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mb-4">
            <User className="h-4 w-4 text-primary shrink-0" />
            <span>Director: {center.director}</span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
            {center.description}
          </p>
        </div>

        {/* Footer detail */}
        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <Landmark className="h-3.5 w-3.5 text-slate-400" /> {center.fundedProjects.length} Projects Active
          </span>
          <span className="font-bold text-primary dark:text-secondary inline-flex items-center gap-1 group-hover:underline">
            View Hub <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>

      {/* Direct Link wrapper */}
      <Link href={`/research/${center.slug}`} className="absolute inset-0 z-10" aria-label={`View ${center.name}`} />
    </div>
  );
}
