"use client";

import React, { useState } from "react";
import { noticesData } from "@/lib/data/notices";
import { Notice } from "@/types";
import { FileText, Download, Calendar, Search, Megaphone, ArrowUpRight } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function NoticeBoard() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "exam" | "admission" | "general">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filter notices
  const filteredNotices = noticesData.filter((notice) => {
    const matchesCategory = selectedCategory === "all" || notice.category === selectedCategory;
    const matchesSearch = notice.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredNotices.length / itemsPerPage);
  const paginatedNotices = filteredNotices.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const categories = [
    { value: "all", label: "All Notices" },
    { value: "exam", label: "Examinations" },
    { value: "admission", label: "Admissions" },
    { value: "general", label: "General" }
  ] as const;

  const handleCategoryChange = (cat: typeof categories[number]["value"]) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm flex flex-col h-full">
      {/* Title Header */}
      <div className="bg-gradient-to-r from-primary to-primary-light p-5 text-white flex items-center justify-between">
        <h3 className="font-serif font-bold text-lg flex items-center gap-2">
          <Megaphone className="h-5 w-5 text-secondary animate-pulse" /> Official Notice Board
        </h3>
        <span className="text-xs bg-white/10 px-2.5 py-1 rounded-full text-slate-200 border border-white/10">
          {filteredNotices.length} Bulletins
        </span>
      </div>

      {/* Filters Bar */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-850 flex flex-col gap-4 bg-slate-50 dark:bg-slate-900/50">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search updates..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors text-slate-800 dark:text-white"
          />
        </div>

        {/* Tab Buttons */}
        <div className="flex gap-1.5 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => handleCategoryChange(cat.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat.value
                  ? "bg-primary text-white shadow-sm"
                  : "bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-450 hover:bg-slate-100 dark:hover:bg-slate-850"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Notices List */}
      <div className="flex-grow p-4 space-y-3 max-h-[420px] overflow-y-auto no-scrollbar">
        {paginatedNotices.length === 0 ? (
          <div className="text-center py-12 text-slate-450 text-sm">
            No bulletins match the filter criteria.
          </div>
        ) : (
          paginatedNotices.map((notice) => (
            <div 
              key={notice.id}
              className={`p-3 rounded-lg border transition-all flex justify-between items-start gap-4 ${
                notice.isUrgent 
                  ? "bg-red-50/50 dark:bg-red-950/10 border-red-200/50 dark:border-red-900/30" 
                  : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800"
              } hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700`}
            >
              <div className="flex gap-3">
                {/* File Icon */}
                <div className={`p-2 rounded shrink-0 ${
                  notice.isUrgent 
                    ? "bg-red-100 dark:bg-red-900/30 text-red-600" 
                    : "bg-slate-100 dark:bg-slate-800 text-primary dark:text-secondary"
                }`}>
                  <FileText className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 line-clamp-2 hover:underline leading-snug">
                    <a href={notice.url}>{notice.title}</a>
                  </h4>
                  <div className="flex items-center gap-3 text-[10px] text-slate-500 dark:text-slate-400 mt-1.5">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {formatDate(notice.date)}
                    </span>
                    <span className={`capitalize font-bold ${
                      notice.category === "exam" ? "text-amber-600" :
                      notice.category === "admission" ? "text-emerald-600" : "text-sky-600"
                    }`}>
                      {notice.category}
                    </span>
                    {notice.isUrgent && (
                      <span className="bg-red-600 text-white font-bold text-[8px] px-1 py-0.2 rounded uppercase animate-pulse">
                        Urgent
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <a 
                href={notice.url}
                target={notice.attachmentFlag ? "_blank" : "_self"}
                rel="noreferrer"
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-450 hover:text-primary dark:hover:text-secondary shrink-0 transition-colors"
                title={notice.attachmentFlag ? "Download Attachment" : "View Notice"}
              >
                {notice.attachmentFlag ? <Download className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
              </a>
            </div>
          ))
        )}
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-slate-200 dark:border-slate-850 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50 text-xs">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded disabled:opacity-50 disabled:pointer-events-none hover:bg-slate-100"
          >
            Prev
          </button>
          <span className="text-slate-500 dark:text-slate-400 font-medium">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded disabled:opacity-50 disabled:pointer-events-none hover:bg-slate-100"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
