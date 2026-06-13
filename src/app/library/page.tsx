"use client";

import React, { useState } from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { BookOpen, Search, Clock, FileText, ChevronRight } from "lucide-react";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/Button";

interface LibraryBook {
  title: string;
  author: string;
  category: string;
  available: boolean;
}

const DUMMY_CATALOG: LibraryBook[] = [
  { title: "Introduction to Algorithms", author: "Thomas H. Cormen", category: "Computer Science", available: true },
  { title: "Sushruta Samhita - English Translation", author: "Kaviraj Kunjalal Bhishagratna", category: "Ayurveda", available: true },
  { title: "Fundamentals of Physics", author: "David Halliday", category: "Physics", available: false },
  { title: "The Discovery of India", author: "Jawaharlal Nehru", category: "History", available: true }
];

export default function LibraryPage() {
  const [query, setQuery] = useState("");
  const [filteredCatalog, setFilteredCatalog] = useState<LibraryBook[]>([]);

  const handleBookSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setFilteredCatalog([]);
      return;
    }

    const res = DUMMY_CATALOG.filter((b) =>
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase()) ||
      b.category.toLowerCase().includes(query.toLowerCase())
    );

    setFilteredCatalog(res);
    toast.success(`Search completed. Found ${res.length} matching books.`);
  };

  const breadcrumbs = [{ label: "Central Library" }];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />

        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-serif font-black text-3xl md:text-5xl leading-tight">Sayaji Rao Gaekwad Library</h1>
            <p className="text-sm text-slate-200">
              The central knowledge sanctuary of BHU housing over 1.3 million physical books and rare Sanskrit manuscripts.
            </p>
          </div>
        </div>

        {/* Catalog Query */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main search and catalogs */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Search catalog */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
              <h2 className="font-serif font-bold text-xl md:text-2xl text-slate-850 dark:text-white flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-primary dark:text-secondary" /> Search Library Catalog
              </h2>
              <div className="h-0.5 w-12 bg-primary dark:bg-secondary" />
              
              <p className="text-xs text-slate-500 leading-relaxed">
                Query the central library index for monographs, course books, journals, or research reference materials.
              </p>

              <form onSubmit={handleBookSearch} className="flex gap-3 text-xs">
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="Search by title, author, or subject area..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-primary transition-colors text-slate-800 dark:text-white"
                  />
                </div>
                <Button type="submit" variant="primary" className="font-bold">Query Index</Button>
              </form>

              {/* Search results */}
              {query && (
                <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Catalog Matches</h4>
                  {filteredCatalog.length === 0 ? (
                    <p className="text-slate-500">No books matched your search terms. Try searching &ldquo;Algorithms&rdquo; or &ldquo;Sushruta&rdquo;.</p>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {filteredCatalog.map((book, idx) => (
                        <div key={idx} className="py-3 flex justify-between items-center">
                          <div>
                            <p className="font-bold text-slate-750 dark:text-slate-200">{book.title}</p>
                            <p className="text-[10px] text-slate-450 mt-0.5">Author: {book.author} | Category: {book.category}</p>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                            book.available 
                              ? "bg-green-150 text-green-700 dark:bg-green-950/20 dark:text-green-400" 
                              : "bg-slate-150 text-slate-500 dark:bg-slate-800"
                          }`}>
                            {book.available ? "Available" : "Checked Out"}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Digitization Section */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
              <h2 className="font-serif font-bold text-xl md:text-2xl text-slate-850 dark:text-white">Rare Manuscripts Project</h2>
              <div className="h-0.5 w-12 bg-primary dark:bg-secondary" />
              
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Sayaji Rao Gaekwad Library houses more than 5,000 rare Sanskrit, Prakrit, and Pali manuscripts dating back to the 14th century. The ongoing **BHU Manuscript Digitization Drive** has successfully scanned and metadata-indexed these documents, making ancient treatises on astronomy, mathematics, medicine, and philosophy available online for global Indology scholars.
              </p>
              
              <div className="pt-4 flex">
                <Button 
                  onClick={() => toast.success("Redirecting to Manuscript digital portal stub...")}
                  variant="outline"
                  className="font-bold text-xs flex items-center gap-1.5"
                >
                  <FileText className="h-4.5 w-4.5 text-primary" /> Browse Manuscripts Digital Portal <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

          </div>

          {/* Right Column: Timings and Info */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Library Schedule Hours */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-base text-slate-850 dark:text-white border-b pb-2 flex items-center gap-2">
                <Clock className="h-4.5 w-4.5 text-primary" /> Operating Hours
              </h3>
              
              <div className="text-xs space-y-3">
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-850 pb-2">
                  <span className="text-slate-500">Main Reading Hall</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-350">24 Hours (Daily)</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-850 pb-2">
                  <span className="text-slate-500">Book Circulation Desk</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-350">08:00 AM - 08:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-850 pb-2">
                  <span className="text-slate-500">Manuscripts Wing</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-350">10:00 AM - 05:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Internet Center</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-350">09:00 AM - 09:00 PM</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
