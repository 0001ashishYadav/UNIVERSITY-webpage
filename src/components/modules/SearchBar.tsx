"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, X, BookOpen, GraduationCap, FileText, Calendar, Building, ArrowRight } from "lucide-react";
import { departmentsData } from "@/lib/data/departments";
import { programsData } from "@/lib/data/programs";
import { newsData } from "@/lib/data/news";
import { eventsData } from "@/lib/data/events";

interface SearchResult {
  title: string;
  category: "Department" | "Program" | "News" | "Event";
  url: string;
}

export default function SearchBar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const router = useRouter();
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery("");
      setResults([]);
    }
  }, [isOpen]);

  // Handle click outside & escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
      // Delay click listener to prevent immediate closing upon trigger click
      setTimeout(() => {
        window.addEventListener("click", handleClickOutside);
      }, 10);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("click", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  // Execute search
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase();
    const matches: SearchResult[] = [];

    // Search Departments
    departmentsData.forEach((dept) => {
      if (dept.name.toLowerCase().includes(q) || dept.description.toLowerCase().includes(q)) {
        matches.push({
          title: dept.name,
          category: "Department",
          url: `/academics/departments/${dept.slug}`
        });
      }
    });

    // Search Programs
    programsData.forEach((prog) => {
      if (prog.name.toLowerCase().includes(q) || prog.eligibility.toLowerCase().includes(q)) {
        matches.push({
          title: `${prog.name} (${prog.degreeType})`,
          category: "Program",
          url: `/academics/programs/${prog.slug}`
        });
      }
    });

    // Search News
    newsData.forEach((art) => {
      if (art.title.toLowerCase().includes(q) || art.excerpt.toLowerCase().includes(q)) {
        matches.push({
          title: art.title,
          category: "News",
          url: `/news/${art.slug}`
        });
      }
    });

    // Search Events
    eventsData.forEach((ev) => {
      if (ev.title.toLowerCase().includes(q) || ev.description.toLowerCase().includes(q)) {
        matches.push({
          title: ev.title,
          category: "Event",
          url: `/events/${ev.slug}`
        });
      }
    });

    setResults(matches.slice(0, 8)); // Limit to 8 matches
  }, [query]);

  const handleSelect = (url: string) => {
    router.push(url);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[100] flex items-start justify-center pt-[10vh] px-4">
      <div 
        ref={modalRef}
        className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Input area */}
        <div className="flex items-center border-b border-slate-200 dark:border-slate-800 px-4 py-3 bg-slate-50 dark:bg-slate-900">
          <Search className="h-5 w-5 text-slate-400 mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search departments, programs, news, events..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none text-base"
          />
          <button 
            onClick={onClose} 
            className="p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-500"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results area */}
        <div className="max-h-[350px] overflow-y-auto p-4">
          {!query && (
            <div className="text-center py-8 text-slate-400">
              <Search className="h-10 w-10 mx-auto mb-3 text-slate-300 dark:text-slate-700" />
              <p className="text-sm font-medium">Search BHU Database</p>
              <p className="text-xs mt-1 text-slate-500">Type above to search for programs, news, courses, or events.</p>
            </div>
          )}

          {query && results.length === 0 && (
            <div className="text-center py-8 text-slate-400">
              <p className="text-sm font-medium">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-xs mt-1 text-slate-500">Check spelling or search for alternative keywords.</p>
            </div>
          )}

          {results.length > 0 && (
            <div className="space-y-1">
              <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Search Results ({results.length})</p>
              {results.map((res, idx) => {
                let Icon = BookOpen;
                if (res.category === "Program") Icon = GraduationCap;
                if (res.category === "News") Icon = FileText;
                if (res.category === "Event") Icon = Calendar;
                if (res.category === "Department") Icon = Building;

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelect(res.url)}
                    className="w-full flex items-center justify-between text-left p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-slate-200/50 dark:bg-slate-800 p-2 rounded-md text-primary dark:text-secondary group-hover:scale-105 transition-transform">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-800 dark:text-slate-200 line-clamp-1">{res.title}</div>
                        <div className="text-[10px] text-slate-500 font-semibold">{res.category}</div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="border-t border-slate-200 dark:border-slate-800 px-4 py-2.5 bg-slate-50 dark:bg-slate-900/50 text-[10px] text-slate-500 flex justify-between">
          <span>Use <kbd className="font-mono bg-white dark:bg-slate-800 border px-1 rounded shadow-sm text-slate-700 dark:text-slate-300">↑↓</kbd> keys to navigate, <kbd className="font-mono bg-white dark:bg-slate-800 border px-1 rounded shadow-sm text-slate-700 dark:text-slate-300">Enter</kbd> to select</span>
          <span>Press <kbd className="font-mono bg-white dark:bg-slate-800 border px-1 rounded shadow-sm text-slate-700 dark:text-slate-300">Esc</kbd> to close</span>
        </div>
      </div>
    </div>
  );
}
