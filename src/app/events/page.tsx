"use client";

import React, { useState } from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import EventCard from "@/components/ui/EventCard";
import FilterSidebar from "@/components/modules/FilterSidebar";
import { eventsData } from "@/lib/data/events";

export default function EventsListingPage() {
  const [searchValue, setSearchValue] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({
    type: []
  });

  const handleFilterChange = (groupId: string, selectedValues: string[]) => {
    setSelectedFilters((prev) => ({ ...prev, [groupId]: selectedValues }));
  };

  const handleClear = () => {
    setSelectedFilters({ type: [] });
    setSearchValue("");
  };

  // Filter events
  const filteredEvents = eventsData.filter((ev) => {
    const matchesSearch = ev.title.toLowerCase().includes(searchValue.toLowerCase()) || 
                          ev.description.toLowerCase().includes(searchValue.toLowerCase());
    const typeFilters = selectedFilters.type || [];
    const matchesType = typeFilters.length === 0 || typeFilters.includes(ev.type);
    return matchesSearch && matchesType;
  });

  const filterGroups = [
    {
      id: "type",
      title: "Event Type",
      options: [
        { value: "Academic", label: "Academic" },
        { value: "Cultural", label: "Cultural" },
        { value: "Sports", label: "Sports" },
        { value: "Workshop", label: "Workshop" }
      ]
    }
  ];

  const breadcrumbs = [{ label: "Events Calendar" }];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-12 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-serif font-black text-3xl md:text-5xl leading-tight">Campus Events Calendar</h1>
            <p className="text-sm text-slate-200">
              Join workshops, global summits, national athletic championships, or inter-faculty cultural nights.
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
              searchPlaceholder="Search events..."
              searchValue={searchValue}
              onSearchChange={setSearchValue}
            />
          </div>

          {/* Events List */}
          <div className="lg:col-span-3 space-y-8">
            {filteredEvents.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-slate-900 border rounded-xl text-slate-500 text-sm">
                No events match your parameters.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredEvents.map((ev) => (
                  <EventCard key={ev.slug} event={ev} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
