import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="flex px-4 py-3 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200/60 dark:border-slate-800/80" aria-label="Breadcrumb">
      <ol className="max-w-7xl mx-auto w-full flex items-center space-x-1.5 md:space-x-2.5 text-xs md:text-sm font-medium">
        <li className="inline-flex items-center">
          <Link 
            href="/" 
            className="inline-flex items-center text-slate-500 hover:text-primary dark:hover:text-secondary transition-colors"
          >
            <Home className="mr-2 h-4 w-4 shrink-0" />
            <span>Home</span>
          </Link>
        </li>
        
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex items-center">
              <ChevronRight className="h-4 w-4 text-slate-400 shrink-0 mx-1" />
              {isLast || !item.href ? (
                <span className="text-slate-800 dark:text-slate-200 font-semibold truncate max-w-[180px] md:max-w-xs" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link 
                  href={item.href} 
                  className="text-slate-500 hover:text-primary dark:hover:text-secondary transition-colors truncate max-w-[150px] md:max-w-xs"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
