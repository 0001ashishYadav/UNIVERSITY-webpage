"use client";

import React, { useState } from "react";
import { Filter, X, ChevronDown, ChevronUp } from "lucide-react";

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterGroup {
  id: string;
  title: string;
  options: FilterOption[];
}

interface FilterSidebarProps {
  groups: FilterGroup[];
  selectedFilters: Record<string, string[]>;
  onChange: (groupId: string, selectedValues: string[]) => void;
  onClear: () => void;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
}

export default function FilterSidebar({
  groups,
  selectedFilters,
  onChange,
  onClear,
  searchPlaceholder = "Search...",
  searchValue = "",
  onSearchChange
}: FilterSidebarProps) {
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (id: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCheckboxChange = (groupId: string, value: string, checked: boolean) => {
    const currentSelected = selectedFilters[groupId] || [];
    let nextSelected: string[];
    
    if (checked) {
      nextSelected = [...currentSelected, value];
    } else {
      nextSelected = currentSelected.filter((v) => v !== value);
    }
    
    onChange(groupId, nextSelected);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-6">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <h3 className="font-serif font-bold text-base flex items-center gap-2 text-slate-800 dark:text-white">
          <Filter className="h-4.5 w-4.5 text-primary dark:text-secondary" /> Filter Options
        </h3>
        <button
          onClick={onClear}
          className="text-xs font-semibold text-primary dark:text-secondary hover:underline cursor-pointer"
        >
          Clear All
        </button>
      </div>

      {/* Optional Search */}
      {onSearchChange && (
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Keyword Search
          </label>
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary transition-colors text-slate-800 dark:text-white"
          />
        </div>
      )}

      {/* Filter Groups */}
      <div className="space-y-5">
        {groups.map((group) => {
          const isCollapsed = collapsedGroups[group.id];
          const selectedValues = selectedFilters[group.id] || [];

          return (
            <div key={group.id} className="space-y-3">
              {/* Group Title Toggle */}
              <button
                onClick={() => toggleGroup(group.id)}
                className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
              >
                <span>{group.title}</span>
                {isCollapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
              </button>

              {/* Group Checkboxes */}
              {!isCollapsed && (
                <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar pr-1 pt-1">
                  {group.options.map((opt) => {
                    const isChecked = selectedValues.includes(opt.value);
                    return (
                      <label 
                        key={opt.value} 
                        className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-355 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => handleCheckboxChange(group.id, opt.value, e.target.checked)}
                          className="h-4 w-4 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary focus:ring-offset-2 cursor-pointer"
                        />
                        <span className="group-hover:text-primary dark:group-hover:text-white transition-colors leading-tight">
                          {opt.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
