"use client";

import React, { useState } from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import NewsCard from "@/components/ui/NewsCard";
import FilterSidebar from "@/components/modules/FilterSidebar";
import { newsData } from "@/lib/data/news";

export default function NewsListingPage() {
  const [searchValue, setSearchValue] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({
    category: []
  });

  const handleFilterChange = (groupId: string, selectedValues: string[]) => {
    setSelectedFilters((prev) => ({ ...prev, [groupId]: selectedValues }));
  };

  const handleClear = () => {
    setSelectedFilters({ category: [] });
    setSearchValue("");
  };

  // Filter logic
  const filteredArticles = newsData.filter((art) => {
    const matchesSearch = art.title.toLowerCase().includes(searchValue.toLowerCase()) || 
                          art.excerpt.toLowerCase().includes(searchValue.toLowerCase());
    const catFilters = selectedFilters.category || [];
    const matchesCategory = catFilters.length === 0 || catFilters.includes(art.category);
    return matchesSearch && matchesCategory;
  });

  const filterGroups = [
    {
      id: "category",
      title: "News Categories",
      options: [
        { value: "Academics", label: "Academics" },
        { value: "Research", label: "Research" },
        { value: "Campus Life", label: "Campus Life" },
        { value: "Admissions", label: "Admissions" },
        { value: "Sports", label: "Sports" }
      ]
    }
  ];

  const breadcrumbs = [{ label: "News Feed" }];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-12 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-serif font-black text-3xl md:text-5xl leading-tight">BHU News Board</h1>
            <p className="text-sm text-slate-200">
              Get the latest coverage on university research breakthroughs, convocations, and student life.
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
              searchPlaceholder="Search news..."
              searchValue={searchValue}
              onSearchChange={setSearchValue}
            />
          </div>

          {/* News List */}
          <div className="lg:col-span-3 space-y-8">
            {filteredArticles.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-slate-900 border rounded-xl text-slate-500 text-sm">
                No articles match your search parameters.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredArticles.map((art) => (
                  <NewsCard key={art.slug} article={art} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
